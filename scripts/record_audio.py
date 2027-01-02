"""Record every word and number in src/data/days, sections, grammar and school with Edge TTS.

Only text that has no recording with the current voice is recorded, so running this again after
adding a day records just the new words. It writes:

  public/audio/<lang>/<slug>.mp3      one file per language and spoken text
  src/data/audio-manifest.json        {"de": {"Hallo": "audio/de/hallo-1a2b3c.mp3"}, ...}

The site reads the manifest and plays the file; text missing from it falls back
to the browser's own voice. Needs: pip install -r scripts/requirements.txt
"""

import asyncio
import hashlib
import json
import os
import re
import sys
import unicodedata
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
DAYS_DIR = ROOT / "src" / "data" / "days"
SECTIONS_DIR = DAYS_DIR.parent / "sections"
GRAMMAR_DIR = DAYS_DIR.parent / "grammar"
SCHOOL_DIR = DAYS_DIR.parent / "school"
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST = ROOT / "src" / "data" / "audio-manifest.json"

# Each language has a native voice, so short words are not read with English sounds.
# (One multilingual voice for all four was tried first: the free Edge service does not
# accept a language tag for it, so it guessed the language and often guessed English.)
# Changing a voice here re-records that language on the next run.
VOICES = {
    "en": "en-US-AvaMultilingualNeural",
    "de": "de-DE-KatjaNeural",
    "fr": "fr-FR-DeniseNeural",
    "es": "es-ES-ElviraNeural",
    "de-man": "de-DE-ConradNeural",  # rows marked "voice": "man", such as Leo in Grade 1
    "fr-man": "fr-FR-HenriNeural",
    "es-man": "es-ES-AlvaroNeural",
    "hi": "hi-IN-SwaraNeural",
    "ko": "ko-KR-SunHiNeural",
}
RATE = "-10%"
PARALLEL = 4
RETRIES = 3
TIMEOUT = 30  # seconds per recording


def spoken(text: str) -> str:
    """Drop reading notes such as "(f)" so they are not said aloud."""
    return re.sub(r"\s*\([^)]*\)", "", text).strip()


def slug(lang: str, text: str) -> str:
    ascii_text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    base = re.sub(r"[^a-z0-9]+", "-", ascii_text.lower()).strip("-")[:40] or "word"
    digest = hashlib.sha1(f"{lang}|{VOICES[lang]}|{text}".encode()).hexdigest()[:6]
    return f"{base}-{digest}"


def collect() -> set[tuple[str, str]]:
    items = set()
    paths = (
        sorted(DAYS_DIR.glob("day-*.json"))
        + sorted(SECTIONS_DIR.glob("*.json"))
        + sorted(GRAMMAR_DIR.glob("*.json"))
        + sorted(SCHOOL_DIR.glob("*.json"))
        + [DAYS_DIR.parent / "assets.json", ROOT / "public" / "newyear" / "greetings.json"]
    )
    for path in paths:
        if not path.exists():
            continue
        day = json.loads(path.read_text(encoding="utf-8"))
        rows = [r for g in day.get("groups", []) for r in g.get("rows", [])]  # grammar subsections, school grades
        for entry in day.get("words", []) + day.get("numbers", []) + rows:
            for lang in VOICES:
                value = entry.get(lang)
                his = f"{lang}-man"
                voice = his if entry.get("voice") == "man" and his in VOICES else lang
                if isinstance(value, str) and spoken(value):
                    items.add((voice, spoken(value)))
            # Game assets carry a mind map per language: its words and example sentences.
            for lang, branches in (entry.get("map") or {}).items():
                if lang not in VOICES:
                    continue
                for branch in branches:
                    for value in (branch.get("w"), branch.get("ex")):
                        if isinstance(value, str) and spoken(value):
                            items.add((lang, spoken(value)))
    return items


async def record(lang: str, text: str, gate: asyncio.Semaphore) -> tuple[str, str, str | None]:
    rel = f"audio/{lang}/{slug(lang, text)}.mp3"
    target = ROOT / "public" / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    async with gate:
        for attempt in range(1, RETRIES + 1):
            try:
                communicate = edge_tts.Communicate(text, VOICES[lang], rate=RATE)
                await asyncio.wait_for(communicate.save(str(target)), timeout=TIMEOUT)
                if target.stat().st_size > 0:
                    return lang, text, rel
            except Exception as error:  # network hiccups are common; retry
                print(f"  try {attempt} for {lang} '{text}' failed: {error}", file=sys.stderr)
                await asyncio.sleep(2 * attempt)
    target.unlink(missing_ok=True)
    return lang, text, None


async def main() -> int:
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    wanted = collect()

    todo = [
        (lang, text)
        for lang, text in sorted(wanted)
        if not (
            manifest.get(lang, {}).get(text) == f"audio/{lang}/{slug(lang, text)}.mp3"
            and (ROOT / "public" / manifest[lang][text]).exists()
        )
    ]
    print(f"{len(wanted)} recordings needed, {len(wanted) - len(todo)} already done, recording {len(todo)}.")

    gate = asyncio.Semaphore(PARALLEL)
    results = await asyncio.gather(*(record(lang, text, gate) for lang, text in todo))

    failed = []
    for lang, text, rel in results:
        if rel:
            manifest.setdefault(lang, {})[text] = rel
        else:
            failed.append(f"{lang} '{text}'")

    # Keep only entries that are still used and whose file exists.
    cleaned = {
        lang: {
            text: rel
            for text, rel in sorted(manifest.get(lang, {}).items())
            if (lang, text) in wanted
            and rel == f"audio/{lang}/{slug(lang, text)}.mp3"
            and (ROOT / "public" / rel).exists()
        }
        for lang in VOICES
    }
    MANIFEST.write_text(json.dumps(cleaned, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Remove recordings that are no longer listed, such as ones made with an older voice.
    keep = {rel for files in cleaned.values() for rel in files.values()}
    for path in AUDIO_DIR.glob("*/*.mp3"):
        if path.relative_to(ROOT / "public").as_posix() not in keep:
            path.unlink()

    total = sum(len(v) for v in cleaned.values())
    print(f"Manifest has {total} recordings.")
    # Tells the publish workflow whether there is anything new to keep.
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
            out.write(f"recorded={len(results) - len(failed)}\n")
    if failed:
        print(f"Could not record {len(failed)}; the site uses the browser voice for these:", file=sys.stderr)
        for item in failed:
            print(f"  {item}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
