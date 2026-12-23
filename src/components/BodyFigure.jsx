import { K } from '../illustrations/flat/kit.jsx';

// A flat 2D man, facing us, on a 400 × 400 grid. Solid shapes only, no outlines.
export default function BodyFigure() {
  return (
    <g>
      <ellipse cx="200" cy="384" rx="78" ry="7" fill={K.shadow} />
      {/* legs and shoes */}
      <rect x="168" y="236" width="31" height="132" rx="13" fill={K.blue} />
      <rect x="201" y="236" width="31" height="132" rx="13" fill={K.blue} />
      <rect x="201" y="236" width="12" height="132" rx="6" fill={K.navy} opacity="0.18" />
      <rect x="172" y="292" width="23" height="16" rx="8" fill={K.navy} opacity="0.12" />
      <rect x="205" y="292" width="23" height="16" rx="8" fill={K.navy} opacity="0.12" />
      <path d="M160 368 Q160 358 172 358 H197 V378 H164 Q160 378 160 374 Z" fill={K.navy} />
      <path d="M240 368 Q240 358 228 358 H203 V378 H236 Q240 378 240 374 Z" fill={K.navy} />
      {/* arms */}
      <rect x="112" y="128" width="25" height="112" rx="12.5" fill={K.skin} />
      <rect x="263" y="128" width="25" height="112" rx="12.5" fill={K.skin} />
      <rect x="112" y="150" width="9" height="90" rx="4.5" fill={K.skinD} opacity="0.55" />
      <rect x="279" y="150" width="9" height="90" rx="4.5" fill={K.skinD} opacity="0.55" />
      <circle cx="124.5" cy="246" r="15" fill={K.skin} />
      <rect x="263" y="236" width="26" height="20" rx="9" fill={K.skin} />
      <rect x="264" y="250" width="5.5" height="18" rx="2.75" fill={K.skin} />
      <rect x="270.5" y="250" width="5.5" height="21" rx="2.75" fill={K.skin} />
      <rect x="277" y="250" width="5.5" height="20" rx="2.75" fill={K.skin} />
      <rect x="283.5" y="250" width="5.5" height="16" rx="2.75" fill={K.skin} />
      {/* shirt */}
      <path d="M152 110 H248 Q264 110 264 126 V242 Q264 250 256 250 H144 Q136 250 136 242 V126 Q136 110 152 110 Z" fill={K.coral} />
      <path d="M108 140 Q108 116 132 114 H150 V164 H108 Z" fill={K.coral} />
      <path d="M292 140 Q292 116 268 114 H250 V164 H292 Z" fill={K.coral} />
      <path d="M200 110 H248 Q264 110 264 126 V242 Q264 250 256 250 H200 Z" fill={K.redD} opacity="0.16" />
      <rect x="136" y="236" width="128" height="14" rx="4" fill={K.navy} />
      <rect x="193" y="238" width="14" height="10" rx="2" fill={K.mustard} />
      <path d="M182 110 L200 132 L218 110 Z" fill={K.cream} />
      {/* neck and head */}
      <rect x="187" y="88" width="26" height="28" rx="6" fill={K.skin} />
      <rect x="187" y="92" width="26" height="9" fill={K.skinD} opacity="0.55" />
      <circle cx="165" cy="68" r="9" fill={K.skin} />
      <circle cx="235" cy="68" r="9" fill={K.skin} />
      <circle cx="235" cy="68" r="4" fill={K.skinD} opacity="0.6" />
      <circle cx="165" cy="68" r="4" fill={K.skinD} opacity="0.6" />
      <circle cx="200" cy="62" r="35" fill={K.skin} />
      <path d="M165 62 Q163 24 200 24 Q238 24 235 62 Q230 46 214 42 Q196 50 172 46 Q167 52 165 62 Z" fill={K.brownD} />
      <g className="a-blink">
        <circle cx="188" cy="66" r="3.8" fill={K.navy} />
        <circle cx="212" cy="66" r="3.8" fill={K.navy} />
      </g>
      <circle cx="181" cy="78" r="5" fill={K.coral} opacity="0.35" />
      <circle cx="219" cy="78" r="5" fill={K.coral} opacity="0.35" />
      <path d="M200 70 L195 80 H203 Z" fill={K.skinD} />
      <path d="M191 86 Q200 95 209 86 Z" fill={K.redD} />
    </g>
  );
}
