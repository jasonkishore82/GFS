"""Record every word and number in src/data/days with Edge TTS.

Only text that has no recording with the current voice is recorded, so running this again after
adding a day records just the new words. It writes:

  public/audio/<lang>/<slug>.mp3      one file per language and spoken text
  src/data/audio-manifest.json        {"de": {"Hallo": "audio/de/hallo-1a2b3c.mp3"}, ...}

The site reads the manifest and plays the file; text missing from it falls back
to the browser's own voice. Needs: pip install -r scripts/requirements.txt
"""

import asyncio
import contextvars
import hashlib
import json
import re
import sys
import unicodedata
from pathlib import Path

import edge_tts
import edge_tts.communicate

ROOT = Path(__file__).resolve().parent.parent
DAYS_DIR = ROOT / "src" / "data" / "days"
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST = ROOT / "src" / "data" / "audio-manifest.json"

# One multilingual voice for every language, so all four sound like the same person.
# Each request is tagged with the word's language so the voice uses native
# pronunciation instead of guessing the language from a single word.
VOICE = "en-US-AvaMultilingualNeural"
LANG_TAGS = {"en": "en-US", "de": "de-DE", "fr": "fr-FR", "es": "es-ES"}
VOICES = {lang: VOICE for lang in LANG_TAGS}
RATE = "-10%"
PARALLEL = 4
RETRIES = 3


_lang_tag: contextvars.ContextVar[str | None] = contextvars.ContextVar("lang_tag", default=None)


def _mkssml(tc, escaped_text):
    """edge-tts's own SSML, with the text wrapped in <lang xml:lang="..."> when a tag is set."""
    if isinstance(escaped_text, bytes):
        escaped_text = escaped_text.decode("utf-8")
    inner = f"<prosody pitch='{tc.pitch}' rate='{tc.rate}' volume='{tc.volume}'>{escaped_text}</prosody>"
    tag = _lang_tag.get()
    if tag:
        inner = f"<lang xml:lang='{tag}'>{inner}</lang>"
    return (
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>"
        f"<voice name='{tc.voice}'>{inner}</voice></speak>"
    )


edge_tts.communicate.mkssml = _mkssml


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
    for path in sorted(DAYS_DIR.glob("day-*.json")):
        day = json.loads(path.read_text(encoding="utf-8"))
        for entry in day.get("words", []) + day.get("numbers", []):
            for lang in VOICES:
                value = entry.get(lang)
                if isinstance(value, str) and spoken(value):
                    items.add((lang, spoken(value)))
    return items


async def record(lang: str, text: str, gate: asyncio.Semaphore) -> tuple[str, str, str | None]:
    rel = f"audio/{lang}/{slug(lang, text)}.mp3"
    target = ROOT / "public" / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    async with gate:
        # First with the language tag; if the service rejects it, once more without.
        for attempt, tag in enumerate([LANG_TAGS[lang]] * RETRIES + [None], start=1):
            _lang_tag.set(tag)
            try:
                await edge_tts.Communicate(text, VOICES[lang], rate=RATE).save(str(target))
                if target.stat().st_size > 0:
                    if tag is None:
                        print(f"  {lang} '{text}' recorded without a language tag", file=sys.stderr)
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

    total = sum(len(v) for v in cleaned.values())
    print(f"Manifest has {total} recordings.")
    if failed:
        print(f"Could not record {len(failed)}; the site uses the browser voice for these:", file=sys.stderr)
        for item in failed:
            print(f"  {item}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
