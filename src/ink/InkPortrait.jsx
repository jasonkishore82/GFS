import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { BEARD, COLLAR, MORE_HAIR, MOUSTACHE, NECK_BAND, NECK_RIBS, NECK_SKIN, NOSES, PRINTS, SHIRT_BUTTONS, SHIRT_INK, SLEEVES, SLEEVE_PRINTS, garment, openShoulders } from './inkPieces.js'

// Copied from the Sketchlab repository (src/characters/InkPortrait.jsx, Development branch).
// GFS uses portraits without scenery, so the scene helpers are stubbed out here.
// Inside <FigurePaused.Provider value={true}> a portrait is one still drawing, with no frame loop.
export const FigurePaused = createContext(false)
const hasScene = () => false
const InkScene = () => null
const sceneBox = () => [0, 0, 240, 250]

// A flat ink portrait that acts as an agent's face: choppy fringe, wavy hair, a
// hooked nose and a spotted top. It blinks, breathes, turns towards the pointer
// and moves smoothly between moods, with hair that swings after the head.
// Show the bust alone or the full body, where every mood has its own gesture.
// Plain SVG, nothing to install. Click the portrait for a laugh.
export const PORTRAIT_MOODS = ['idle', 'happy', 'laugh', 'talk', 'think', 'listen', 'wink', 'love', 'surprised', 'confused', 'sad', 'sleepy']

// smile: mouth curve. open: mouth opening. w: mouth half-width. lidL/lidR: eye
// opening. arc: closed eyes curve up (1) or down (0). brow: lift. worry: inner
// brow ends up (+) or down (-). yaw/pitch/tilt: the head.
export const REST = { smile: 4, open: 0, w: 14, lidL: 1, lidR: 1, arc: 0, brow: 0, browR: 0, worry: 0, yaw: 0, pitch: 0, tilt: 0, blush: 0.5 }
export const MOODS = {
  idle: {},
  happy: { smile: 8, w: 17, brow: 2, tilt: 4, blush: 1 },
  laugh: { smile: 5, open: 17, w: 17, lidL: 0, lidR: 0, arc: 1, brow: 4, pitch: -3, blush: 1 },
  talk: { smile: 3, w: 12, brow: 1 },
  think: { smile: -1, w: 9, brow: 1, browR: 5, yaw: 7, pitch: -5, tilt: 5, blush: 0.2 },
  listen: { smile: 4, w: 12, brow: 3, yaw: 3, tilt: 9 },
  wink: { smile: 8, w: 16, lidR: 0, arc: 0.9, brow: 2, browR: -3, tilt: -6, blush: 1 },
  love: { smile: 5, open: 8, w: 14, lidL: 0, lidR: 0, arc: 1, brow: 3, worry: 2, tilt: 5, blush: 1.3 },
  surprised: { smile: 0, open: 15, w: 7, lidL: 1.35, lidR: 1.35, brow: 8, pitch: -3, blush: 0.2 },
  confused: { smile: -3, w: 10, brow: -1, browR: 6, worry: -1, tilt: -8, lidL: 0.8, blush: 0.2 },
  sad: { smile: -6, w: 11, brow: 1, worry: 5, pitch: 6, tilt: -4, lidL: 0.85, lidR: 0.85, blush: 0.2 },
  sleepy: { smile: 2, open: 2, w: 6, lidL: 0, lidR: 0, brow: 1, pitch: 8, tilt: 8, blush: 0.6 },
  // GFS: extra moods for the Feelings and emotions words
  angry: { smile: -6, w: 12, brow: -4, worry: -6, lidL: 0.75, lidR: 0.75, pitch: 3, blush: 0.9 },
  scared: { smile: -5, open: 12, w: 8, lidL: 1.4, lidR: 1.4, brow: 9, worry: 8, pitch: 5, tilt: -4 },
  worried: { smile: -3, w: 9, brow: 2, worry: 7, lidL: 0.9, lidR: 0.9, tilt: -6, pitch: 3 },
  calm: { smile: 4, w: 12, lidL: 0, lidR: 0, arc: 1, brow: 1, tilt: 3, blush: 0.4 },
  bored: { smile: -1, w: 10, lidL: 0.5, lidR: 0.5, brow: -1, tilt: 10, pitch: 4 },
  excited: { smile: 7, open: 14, w: 16, lidL: 1.25, lidR: 1.25, brow: 7, pitch: -3, blush: 1.1 },
  proud: { smile: 7, w: 15, lidL: 0.65, lidR: 0.65, brow: 2, pitch: -7, tilt: 3, blush: 0.6 },
  shy: { smile: 3, w: 9, lidL: 0.6, lidR: 0.6, brow: 1, worry: 2, pitch: 7, yaw: 8, tilt: 8, blush: 1.6 },
  nervous: { smile: -2, w: 14, brow: 3, worry: 5, lidL: 1.15, lidR: 1.15, tilt: 4, blush: 0.3 },
  lonely: { smile: -4, w: 10, lidL: 0.7, lidR: 0.7, worry: 4, pitch: 8, tilt: -9, blush: 0.1 },
  sick: { smile: -3, open: 3, w: 9, lidL: 0.55, lidR: 0.55, worry: 4, pitch: 5, tilt: 6, blush: 0 },
  embarrassed: { smile: 2, w: 10, lidL: 0.45, lidR: 0.45, worry: 3, yaw: -14, pitch: 7, tilt: -8, blush: 0.9 },
  disappointed: { smile: -5, w: 11, lidL: 0.5, lidR: 0.5, worry: 2, brow: -1, pitch: 6, tilt: 0, blush: 0 },
}
for (const k in MOODS) MOODS[k] = { ...REST, ...MOODS[k] }

// Hair: `back` is the mass behind the head, `fringe` the cut edge over the
// forehead (closed over the crown to make the front piece).
const CHOPPY = 'M -46,96 C -42,89 -37,85 -34,77 C -33,81 -31,83 -28,84 C -24,82 -22,79 -21,75 C -19,80 -15,83 -11,82 C -7,80 -5,77 -4,73 C -1,79 5,81 9,80 C 12,78 13,75 13,71 C 17,77 23,80 28,79 C 33,83 42,88 49,97'
const SWEPT = 'M -46,98 C -42,84 -22,80 -2,66 C 4,62 8,58 10,54 C 18,70 38,74 49,98'
export const CROWN = ' C 54,64 42,36 8,36 C -32,36 -52,62 -46,96 Z'
const ring = (cx, cy, r, n, bump) => {
  const at = (a, R) => `${(cx + Math.cos(a) * R).toFixed(2)},${(cy + Math.sin(a) * R * 0.98).toFixed(2)}`
  let d = `M ${at(0, r)}`
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2
    d += ` C ${at(a - 0.06, r + bump)} ${at(b + 0.06, r + bump)} ${at(b, r)}`
  }
  return d + ' Z'
}
export const HAIR = {
  wavy: { back: 'M -30,28 C -12,13 24,14 39,35 C 57,46 56,74 55,92 C 54,112 53,126 60,138 C 65,146 69,154 62,161 C 57,166 53,165 50,161 C 47,172 37,173 33,164 C 29,174 20,174 15,166 L -15,166 C -20,175 -30,174 -34,165 C -38,175 -50,174 -53,163 C -58,170 -72,165 -68,153 C -63,140 -67,118 -67,92 C -69,58 -54,31 -30,28 Z', fringe: CHOPPY },
  bob: { back: 'M -30,28 C -12,14 26,14 42,34 C 64,52 64,92 64,122 C 64,138 60,148 48,152 C 36,154 24,150 18,146 L -16,146 C -24,151 -38,155 -50,152 C -62,148 -67,138 -67,122 C -68,78 -62,36 -30,28 Z', fringe: 'M -46,97 C -42,90 -40,84 -38,79 C -22,83 22,83 40,79 C 43,84 46,90 49,97' },
  long: { back: 'M -30,28 C -12,14 24,14 40,34 C 62,52 58,92 62,122 C 66,152 78,180 70,214 C 58,220 44,214 34,206 L -36,206 C -48,216 -62,220 -74,212 C -80,180 -68,152 -66,122 C -64,78 -62,36 -30,28 Z', fringe: SWEPT },
  bun: { back: 'M -20,33 C -32,16 -20,-5 3,-5 C 27,-5 38,16 26,33 C 46,42 54,66 52,96 C 50,110 42,116 34,118 L -30,118 C -40,116 -48,110 -49,96 C -51,66 -42,42 -20,33 Z', fringe: SWEPT },
  crop: { back: 'M -38,44 C -30,24 -4,16 14,20 C 22,14 34,18 36,28 C 52,38 56,64 52,96 C 48,106 42,110 36,112 L -34,112 C -42,110 -48,104 -49,94 C -54,74 -50,54 -38,44 Z', fringe: 'M -46,96 C -44,86 -42,80 -38,74 C -30,78 -22,76 -14,70 C -8,76 4,76 12,68 C 18,74 30,76 38,72 C 43,80 46,88 49,97' },
  curls: { back: ring(1, 86, 64, 15, 17), fringe: 'M -46,97 C -48,82 -38,74 -31,79 C -28,68 -14,66 -10,75 C -6,65 10,65 13,75 C 17,66 31,68 33,79 C 42,74 51,84 49,97' },
  ...MORE_HAIR,
}
export const PORTRAIT_HAIR = Object.keys(HAIR)
export const PORTRAIT_TOPS = ['dots', 'stripes', 'checks', 'plain', ...Object.keys(PRINTS)]
export const PORTRAIT_NECKS = ['scoop', 'crew', 'ribbed', 'collar', 'wrap', 'cardigan']
export const PORTRAIT_NOSES = Object.keys(NOSES)
export const PORTRAIT_BEARDS = ['none', 'moustache', 'full']
export const PORTRAIT_GLASSES = ['round', 'large', 'square']
export const PORTRAIT_BACKDROPS = ['none', 'circle', 'square']

// Move every point of a path: cheap enough per frame, and it lets hair bend.
export const warp = (d, f) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => {
  const p = f(+x, +y)
  return p[0].toFixed(2) + ',' + p[1].toFixed(2)
})

const SPOTS = [[-58, 209], [-41, 203], [-49, 224], [-30, 217], [-65, 232], [-36, 237], [-15, 224], [-20, 241], [2, 221], [-2, 237], [17, 215], [15, 233], [34, 205], [33, 224], [51, 209], [50, 230], [63, 220], [65, 238]]
export const HEART = 'M 0,7 C -12,-1 -7,-10 0,-4 C 7,-10 12,-1 0,7 Z'
export const SHIRT = 'M -44,190 C -62,195 -71,214 -72,246 L 70,246 C 69,214 60,195 41,189 C 30,200 12,210 -3,212 C -20,208 -34,200 -44,190 Z'

// Full body. Hands are placed by target (x, y) and the elbow is solved; `b` is
// which way it bends (1 or -1, eased between). Left and right as seen on screen.
// lt/rt turn the wrist (-1 shows the palm), ls/rs spread the fingers, rc curls the right hand.
const ARMS_DOWN = { lx: -72, ly: 318, lb: 1, lt: 1, ls: 0.1, lc: 0, rx: 69, ry: 318, rb: 1, rt: 1, rs: 0.1, rc: 0 }
const POSES = {
  happy: { lx: -47, ly: 284, rx: 45, ry: 284 },
  laugh: { lx: -16, ly: 278, rx: 14, ry: 290 },
  talk: { lx: -120, ly: 236, lb: -1, lt: -1, ls: 0.6, rx: 118, ry: 222, rb: -1, rt: -1, rs: 0.6 },
  think: { lx: 10, ly: 262, rx: 17, ry: 198, rc: 1 },
  listen: { rx: 71, ry: 143, rb: -1, rt: -1 },
  wink: { lx: -47, ly: 284, rx: 96, ry: 142, rb: -1, rt: -1, rs: 1 },
  love: { lx: -15, ly: 244, rx: 12, ry: 248 },
  surprised: { lx: -93, ly: 172, lb: -1, lt: -1, ls: 1, rx: 90, ry: 172, rb: -1, rt: -1, rs: 1 },
  confused: { lx: -118, ly: 232, lb: -1, lt: -1, ls: 0.7, rx: 116, ry: 232, rb: -1, rt: -1, rs: 0.7 },
  sad: { lx: -14, ly: 296, rx: 11, ry: 300 },
}
// Four fingers, little to index: where each starts, its length and how far it fans
export const FINGERS = [[-6.3, 10, -15], [-2.1, 13.6, -5], [2.1, 14.8, 4], [6.3, 12.6, 13]]
export const finger = (n) => `M -2.1,0 V ${n - 2.1} A 2.1 2.1 0 0 0 2.1,${n - 2.1} V 0`
// a child's head is bigger, so hands beside it move out
const YOUNG_POSES = { listen: { rx: 84, ry: 134 }, wink: { rx: 110 }, surprised: { lx: -103, rx: 100 } }
// and a baby's arms are short, next to a head that is bigger still
const BABY_POSES = { think: { rx: 26, ry: 204 }, listen: { rx: 106, ry: 150 }, wink: { rx: 118, ry: 160 }, surprised: { lx: -116, ly: 162, rx: 114, ry: 162 } }
const poseOf = (name, p) => ({ ...ARMS_DOWN, ...POSES[name], ...(p.baby ? BABY_POSES[name] : p.young && YOUNG_POSES[name]) })
export const PORTRAIT_WRINKLES = ['none', 'some', 'many']
export const WRINKLES = {
  some: 'M -33,99 L -37,97 M -33,104 L -37,105 M 36,98 L 40,96 M 36,103 L 40,104 M -12,78 Q 2,75 16,78',
  many: 'M -14,73 Q 2,70 18,73 M -10,79 Q 2,77 14,79 M -24,114 Q -17,118 -10,114 M 13,113 Q 20,117 27,113 M -15,120 Q -24,126 -24,134 M 18,120 Q 27,126 27,134',
}
export const HEAD = 'M -43,88 C -43,58 -20,48 2,48 C 28,48 46,62 46,90 C 46,134 33,157 2,157 C -31,157 -43,132 -43,88 Z'
export const BABY_HEAD = 'M -43,88 C -43,58 -20,48 2,48 C 28,48 46,62 46,90 C 56,130 37,157 2,157 C -34,157 -53,130 -43,88 Z'
// a sleepsuit has no hem: the torso ends in a round bottom instead
const roundTummy = (d) => d.replace('-51,268 -48,306', '-68,302 -38,314').replace('Q -1,316 46,306', 'Q -1,322 36,314').replace('C 49,268 55,246', 'C 66,302 55,246')
export const BIB = 'M -30,187 C -44,222 -28,256 -1,256 C 26,256 42,222 28,187 C 16,208 -18,208 -30,187 Z'
export const PORTRAIT_BODIES = ['bust', 'full']
export const PORTRAIT_BOTTOMS = ['trousers', 'shorts', 'skirt']
export const TORSO = 'M -44,190 C -56,193 -62,202 -61,214 C -57,246 -51,268 -48,306 Q -1,316 46,306 C 49,268 55,246 59,214 C 60,202 54,193 41,189 C 30,200 12,210 -3,212 C -20,208 -34,200 -44,190 Z'
const TORSO_SPOTS = [...SPOTS.filter(([, y]) => y < 236), ...[0, 1, 2, 3, 4].flatMap((row) => [-44, -24, -3, 17, 37].map((x, i) => [x + (row % 2) * 10 - 4, 244 + row * 17 + ((i * 7 + row * 5) % 6)]))]
// all the dots as one path: far cheaper to repaint than an element each
const dots = (list) => list.map(([x, y], i) => {
  const a = ((i * 37) % 30) - 15, r = (a * Math.PI) / 180, dx = -Math.sin(r) * 4.1, dy = Math.cos(r) * 4.1
  return `M ${(x - dx).toFixed(2)},${(y - dy).toFixed(2)} A 2.5 4.1 ${a} 1 1 ${(x + dx).toFixed(2)},${(y + dy).toFixed(2)} A 2.5 4.1 ${a} 1 1 ${(x - dx).toFixed(2)},${(y - dy).toFixed(2)} Z`
}).join(' ')
export const BUST_DOTS = dots(SPOTS)
export const FULL_DOTS = dots(TORSO_SPOTS)
const at = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
const xy = (a) => a[0].toFixed(2) + ',' + a[1].toFixed(2)
// middle joint of a two-part limb reaching from `a` to `b`
const joint = (a, b, len, bend) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.hypot(dx, dy))
  const h = Math.sqrt(Math.max(0, len * len - (d * d) / 4)) * bend
  return [(a[0] + b[0]) / 2 - (dy / d) * h, (a[1] + b[1]) / 2 + (dx / d) * h]
}
// An arm as joints: upper-arm angle (0 hangs down, 90 points out, 180 up), how far the
// elbow turns from straight, and both lengths. Easing these keeps the arm whole.
const DEG = 180 / Math.PI
const wrap = (v, from) => ((((v - from) % 360) + 360) % 360) + from
const toJoints = (a, j, b, side) => {
  const A = Math.atan2(j[1] - a[1], j[0] - a[0]) * DEG, B = Math.atan2(b[1] - j[1], b[0] - j[0]) * DEG
  return [wrap(side * (A - 90), -120), wrap(side * (B - A), -180), Math.hypot(j[0] - a[0], j[1] - a[1]), Math.hypot(b[0] - j[0], b[1] - j[1])]
}
const fromJoints = (a, [up, elbow, l1, l2], side) => {
  const A = (90 + side * up) / DEG, B = A + (side * elbow) / DEG
  const j = [a[0] + Math.cos(A) * l1, a[1] + Math.sin(A) * l1]
  return [j, [j[0] + Math.cos(B) * l2, j[1] + Math.sin(B) * l2]]
}
// limb outline up to `u`: 1 is the middle joint, 2 the far end. `from` skips its start
const tube = (a, j, b, u, from = 0) => (u <= 1 ? `M ${xy(at(a, j, from))} L ${xy(at(a, j, u))}` : `M ${xy(at(a, j, from))} L ${xy(at(a, j, 0.65))} Q ${xy(j)} ${xy(at(j, b, 0.35))} L ${xy(at(j, b, u - 1))}`)

// One arm or leg: skin, then a sleeve (or trouser leg) over it.
function Limb({ k, set, o, skin, width, cloth, pattern, paint, end, rim, shoulder }) {
  const line = { fill: 'none', strokeLinejoin: 'round' }
  return (
    <g>
      {/* a thin light edge, so a sleeve still shows over a top of the same ink */}
      {rim && <g clipPath={rim}><path ref={set(k + 'rim')} {...line} stroke={o.patternColor} strokeWidth={width + o.line + 3.6} /></g>}
      <path ref={set(k + 'skinO')} {...line} stroke={o.lineColor} strokeWidth={skin + o.line} />
      <path ref={set(k + 'skin')} {...line} stroke={o.skinColor} strokeWidth={skin - o.line} />
      <g ref={set(k + 'end')}>{end}</g>
      <g style={{ display: cloth ? '' : 'none' }}>
        {!shoulder && <circle ref={set(k + 'capO')} r={(width + o.line) / 2} fill={o.lineColor} />}
        <path ref={set(k + 'clothO')} {...line} stroke={o.lineColor} strokeWidth={width + o.line} />
        {!shoulder && <circle ref={set(k + 'cap')} r={(width - o.line) / 2} fill={cloth || 'none'} />}
        <path ref={set(k + 'cloth')} {...line} stroke={cloth || 'none'} strokeWidth={width - o.line} />
        {shoulder && <path ref={set(k + 'join')} fill={cloth} stroke={cloth} strokeWidth="1.2" strokeLinejoin="round" />}
        <path
          ref={set(k + 'print')}
          {...line}
          style={{ display: pattern && pattern !== 'plain' ? '' : 'none' }}
          stroke={o.patternColor}
          strokeWidth={pattern === 'dots' ? 5 : width - o.line}
          strokeLinecap={pattern === 'dots' ? 'round' : 'butt'}
          strokeDasharray={pattern === 'bands' ? '2 4 2 4 2 4 2 400' : pattern === 'dots' ? '3 14' : pattern === 'checks' ? '2 12' : '4.5 8.5'}
        />
        <path ref={set(k + 'seam')} {...line} style={{ display: pattern === 'checks' ? '' : 'none' }} stroke={o.patternColor} strokeWidth={2} />
        {/* a print has one piece for the upper arm and one for the forearm */}
        {paint && ['U', 'F'].map((part) => <path key={part} ref={set(k + 'paint' + part)} {...line} stroke={`url(#${paint + k + part})`} strokeWidth={width - o.line} />)}
        {paint && <path ref={set(k + 'joinP')} fill={`url(#${paint})`} />}
        {shoulder && o.top === 'pocket' && (
          <>
            <path ref={set(k + 'cuffO')} {...line} stroke={o.lineColor} strokeWidth={width + o.line + 3} />
            <path ref={set(k + 'cuff')} {...line} stroke={cloth} strokeWidth={width - o.line + 3} />
          </>
        )}
        {shoulder && <path ref={set(k + 'slope')} {...line} stroke={o.lineColor} strokeWidth={o.line} strokeLinecap="round" />}
      </g>
    </g>
  )
}

const MARKS = ['think', 'listen', 'sleepy', 'love', 'surprised', 'confused', 'sad']
const CLIPS = {
  none: 'M -40,-40 H 280 V 250 H -40 Z',
  circle: 'M 8,138 V -30 H 232 V 138 A 112 112 0 0 1 8,138 Z',
  square: 'M 8,-30 H 232 V 222 A 28 28 0 0 1 204,250 H 36 A 28 28 0 0 1 8,222 Z',
}

function Portrait({ mood, onClick, ...o }) {
  const id = useId().replace(/:/g, '')
  const root = useRef(null)
  const el = useRef({})
  const set = (k) => (n) => { el.current[k] = n }
  const live = useRef(null)
  const scenery = useRef(null)
  const paused = useContext(FigurePaused)
  live.current = { ...o, mood }
  const state = useRef(null)
  if (!state.current) state.current = { c: { ...(MOODS[mood] || REST) }, fx: {}, t: Math.random() * 9, blink: 1.5 + Math.random() * 3, gx: 0, gy: 0, px: 0, py: 0, pose: poseOf(mood, o), sway: 0, sv: 0, lastX: null, laugh: 0 }

  const draw = (dt, still) => {
    const s = state.current, p = live.current, e = el.current, c = s.c
    if (!e.head) return
    s.laugh = Math.max(0, s.laugh - dt)
    const name = s.laugh > 0 ? 'laugh' : MOODS[p.mood] ? p.mood : 'idle'
    s.t += dt * p.speed
    const t = s.t, k = still ? 1 : 1 - Math.exp(-dt * 9), m = still ? 0 : 1
    for (const key in REST) c[key] += (MOODS[name][key] - c[key]) * k
    for (const n of PORTRAIT_MOODS) s.fx[n] = (s.fx[n] || 0) + ((name === n ? 1 : 0) - (s.fx[n] || 0)) * k
    const f = s.fx
    const aware = p.follow && !still ? 1 - Math.max(f.sleepy, f.think) : 0
    s.gx += (s.px * aware - s.gx) * k
    s.gy += (s.py * aware - s.gy) * k

    s.blink -= dt
    if (s.blink < -0.16) s.blink = Math.random() < 0.2 ? 0.12 : 2 + Math.random() * 3.4
    const lid = s.blink < 0 && !still ? Math.abs(s.blink + 0.08) / 0.08 : 1

    const syllable = Math.abs(Math.sin(t * 8.3) * Math.sin(t * 3.1 + 1)) * (Math.sin(t * 1.3) > -0.75 ? 1 : 0)
    // scenery is drawn less often than the face, and less again in a grid
    s.wait = (s.wait || 0) + dt * p.speed
    s.skip = (s.skip ?? (p.turn || 0)) + 1
    if (still || !dt || s.skip % (p.turn === undefined ? 2 : 6) === 0) {
      scenery.current?.({ t, dt: still ? 0 : s.wait, still, name, f, gx: s.gx, gy: s.gy, syllable })
      s.wait = 0
    }
    const yaw = c.yaw + s.gx * 8 + m * (Math.sin(t * 0.7) * 1.2 + f.talk * Math.sin(t * 2.1) * 2)
    const pitch = c.pitch + s.gy * 5 + m * (f.talk * Math.sin(t * 4.2) * 1.1 + f.sleepy * Math.sin(t * 1.4) * 2.4)
    const tilt = c.tilt + s.gx * 2 + m * (Math.sin(t * 0.9) + f.happy * Math.sin(t * 3) * 2.5 + f.love * Math.sin(t * 2.4) * 3 + f.talk * Math.sin(t * 1.7) * 2)
    const breath = m * Math.sin(t * 1.7) * 1.1
    const hop = m * f.laugh * Math.abs(Math.sin(t * 9)) * -3.2
    const lift = breath * 0.7 + hop + pitch * 0.25

    // hair tips: a damped spring pulled by how fast the head moves sideways
    const x = yaw * 0.8 + tilt * 1.6, step = still ? 0 : Math.min(dt, 0.04)
    if (step && s.lastX !== null) {
      s.sv += (-s.sway * 70 - s.sv * 7 - ((x - s.lastX) / step) * 3) * step
      s.sway = Math.max(-14, Math.min(14, s.sway + s.sv * step))
    }
    s.lastX = x
    const sway = s.sway + m * Math.sin(t * 1.3) * 0.8
    const turn = `rotate(${tilt} 0 165) translate(0 ${lift + (p.body !== 'full' ? (p.baby ? 25 : 10) : p.baby ? -32 : p.young ? -14 : 22)}) scale(${p.body !== 'full' ? 1 : p.baby ? 1.45 : p.young ? 1.16 : 0.93})`
    e.head.setAttribute('transform', turn)
    e.backG.setAttribute('transform', turn)
    const H = HAIR[p.hair] || HAIR.wavy
    e.lockG.setAttribute('transform', turn)
    const bend = (a, b) => {
      const q = Math.max(0, (b - 85) / 80)
      return [a - yaw * 0.35 + sway * q * q * 0.9, b - hop * q * 0.9 + Math.sin(t * 1.6 + a * 0.06) * q * 0.7 * m]
    }
    for (const key of ['back', 'backShine', 'wisps', 'loops', 'lock']) e[key].setAttribute('d', warp((key !== 'lock' || !H.lockOn || H.lockOn === p.body) && H[key] || '', bend))
    const front = (a, b) => {
      const q = Math.max(0, 1 - Math.abs(a - 1) / 48)
      return [a + yaw * 0.3 * q + sway * 0.07, b + pitch * 0.25 * q]
    }
    e.front.setAttribute('d', warp(H.fringe + CROWN, front))
    e.fringe.setAttribute('d', warp(H.fringe, front))
    e.shine.setAttribute('d', warp(H.shine || '', front))
    e.frontLoops.setAttribute('d', warp(H.frontLoops || '', front))
    // the beard keeps to the jaw while its inner edge turns with the face
    e.beard.setAttribute('d', p.beard !== 'full' ? '' : warp(BEARD, (a, b) => {
      const q = b > 130 ? 0 : Math.max(0, 1 - ((a - 1) / 45) ** 2)
      return [a + yaw * q, b + pitch * q]
    }))
    e.ears.setAttribute('transform', `translate(${-yaw * 0.3} ${-pitch * 0.3})`)
    const child = p.baby ? 1.2 : p.young ? 1 : 0 // a child's face sits lower, with bigger eyes
    e.face.setAttribute('transform', `translate(${yaw} ${pitch + child * 4})`)
    e.nose.setAttribute('transform', `translate(${yaw * 0.35} ${pitch * 0.25})`)
    e.specs.setAttribute('transform', `translate(${yaw} ${pitch + child * 4})`)
    e.body.setAttribute('transform', `translate(0 ${breath * 0.9 + 1 + hop * 0.35})${p.body === 'full' ? '' : p.baby ? ' scale(0.74 1)' : p.young ? ' scale(0.84 1)' : ''}`)
    for (const g of [e.ringL, e.ringR]) g.setAttribute('transform', `rotate(${-tilt - sway * 2.2})`)

    const eye = (side, open) => {
      const v = open * lid, shut = v < 0.2
      e['eye' + side].setAttribute('ry', Math.max(0.1, (5.8 + Math.min(1.4, child)) * v))
      e['eye' + side].style.display = shut ? 'none' : ''
      e['lid' + side].style.display = shut ? '' : 'none'
      const b = open < 0.5 ? 5 - c.arc * 13 : 2
      e['lid' + side].setAttribute('d', `M -7,${-b * 0.3} Q 0,${b} 7,${-b * 0.3}`)
    }
    eye('L', c.lidL)
    eye('R', c.lidR)
    e.browL.setAttribute('transform', `translate(-22 ${88 - c.brow}) rotate(${-c.worry * 4})`)
    e.browR.setAttribute('transform', `translate(24 ${87 - c.brow - c.browR}) rotate(${c.worry * 4})`)

    // the mouth is one closed shape: flat it reads as a line, open it fills
    const open = Math.max(0, c.open + f.talk * (m ? syllable * 11 : 5) + m * (f.laugh * Math.sin(t * 9) * 2 + f.sleepy * Math.sin(t * 1.4) * 1.5))
    const w = c.w - f.talk * syllable * 3 * m
    const up = c.smile * 1.3 * (1 - Math.min(1, open / 14) * 0.6) - f.surprised * open * 0.7
    const low = up + open * (1.25 + f.surprised * 0.4), y = 134 - c.smile * 0.35
    const d = `M ${-w},${y} C ${-w * 0.5},${y + up} ${w * 0.5},${y + up} ${w},${y} C ${w * 0.75},${y + low} ${-w * 0.75},${y + low} ${-w},${y} Z`
    e.mouth.setAttribute('d', d)
    e.mouth.style.fillOpacity = Math.min(1, open / 2)
    e.mouthClip.setAttribute('d', d)
    e.lips.setAttribute('d', d)
    e.tongue.setAttribute('cy', y + low * 0.75 + 2)
    e.tongue.style.opacity = open > 5 ? 1 : 0
    e.blush.style.opacity = p.blush ? Math.min(1, c.blush * 0.75) : 0

    if (p.body === 'full') {
      const q = s.pose, goal = poseOf(name, p), sh = breath * 0.9 + 1 + hop * 0.35
      for (const key in ARMS_DOWN) q[key] += (goal[key] - q[key]) * (still ? 1 : 1 - Math.exp(-dt * 7))
      const shift = m * (Math.sin(t * 0.8) * 1.2 + f.happy * Math.sin(t * 3) * 4 + f.love * Math.sin(t * 2.4) * 5 + f.sleepy * Math.sin(t * 1.4) * 2)
      e.bodyPrint?.setAttribute('patternTransform', `translate(0 ${sh})`)
      e.upper.setAttribute('transform', `translate(${shift} 0)`)
      e.hips.setAttribute('transform', `translate(${shift} ${sh})`)
      const limb = (k, a, b, len, j, cut, from = 0) => {
        // the layers below start a touch later, so their ends stay hidden
        const under = from && from + 0.035
        const all = tube(a, j, b, 2, under), cloth = tube(a, j, b, cut, from)
        e[k + 'skinO'].setAttribute('d', all)
        e[k + 'skin'].setAttribute('d', all)
        e[k + 'clothO'].setAttribute('d', tube(a, j, b, cut + p.line / 2 / len, under))
        e[k + 'cloth'].setAttribute('d', tube(a, j, b, cut - p.line / 2 / len, from))
        e[k + 'print'].setAttribute('d', cloth)
        e[k + 'rim']?.setAttribute('d', tube(a, j, b, cut, under))
        e[k + 'seam'].setAttribute('d', cloth)
        e[k + 'cap']?.setAttribute('transform', `translate(${a[0]} ${a[1]})`)
        e[k + 'capO']?.setAttribute('transform', `translate(${a[0]} ${a[1]})`)
      }
      const wave = m * Math.sin(t * 8), beat = m * f.talk
      // small movements on top of the pose each hand is heading for
      const LM = [beat * Math.sin(t * 2.6) * 7 + m * f.confused * Math.sin(t * 3) * 2, beat * Math.sin(t * 3.4) * 9 + m * (f.confused * Math.sin(t * 3) * 4 + f.surprised * wave * 1.5 + f.laugh * wave)]
      const RM = [beat * Math.sin(t * 2.9 + 1) * 8 + m * f.wink * Math.sin(t * 7) * 9, beat * Math.sin(t * 3.9 + 2) * 11 + m * (f.confused * Math.sin(t * 3) * 4 - f.surprised * wave * 1.5 - f.laugh * wave) + f.think * pitch * 0.6]
      for (const [k, a, b, move, side, bend] of [['armL', [-51, 208 + sh], [goal.lx, goal.ly], LM, 1, goal.lb], ['armR', [49, 208 + sh], [goal.rx, goal.ry], RM, -1, goal.rb]]) {
        const solve = (x, y) => {
          // never reach past the arm's length, or the sleeve would stretch
          const d = Math.hypot(x - a[0], y - a[1]), most = p.baby ? 87 : 119, hand = d > most ? at(a, [x, y], most / d) : [x, y]
          // a hand at the chin keeps its elbow by the ribs: the upper arm points at us
          return toJoints(a, k === 'armR' && name === 'think' && !p.baby ? [55, 259 + sh] : joint(a, hand, p.baby ? 44 : 60, side * bend), hand, side)
        }
        const rest = solve(b[0], b[1]), live = solve(b[0] + move[0], b[1] + move[1])
        const arm = (s[k] ||= [...rest]), ease = still ? 1 : 1 - Math.exp(-dt * 7)
        rest.forEach((v, n) => { arm[n] += (v - arm[n]) * ease })
        const [j, end] = fromJoints(a, arm.map((v, n) => v + (n < 2 ? wrap(live[n] - rest[n], -180) : live[n] - rest[n])), side)
        // the sleeve's own outline starts at the armpit: lower down when the arm hangs
        const reach = Math.max(1, Math.hypot(j[0] - a[0], j[1] - a[1]))
        const u = [(j[0] - a[0]) / reach, (j[1] - a[1]) / reach]
        const from = (6 + 11 * Math.max(0, u[1])) / reach
        const rolled = p.top === 'pocket'
        limb(k, a, end, 60, j, rolled ? 1.46 : 1.78, from)
        e[k + 'print'].setAttribute('stroke-dashoffset', (p.top === 'bands' ? 34 - reach : -14) + from * reach)
        if (rolled && e[k + 'cuff']) {
          // the cuff sits below the bend of the elbow, however short the forearm looks
          const edge = p.line / Math.max(20, Math.hypot(end[0] - j[0], end[1] - j[1]))
          e[k + 'cuffO'].setAttribute('d', `M ${xy(at(j, end, 0.36))} L ${xy(at(j, end, 0.58))}`)
          e[k + 'cuff'].setAttribute('d', `M ${xy(at(j, end, 0.36 + edge))} L ${xy(at(j, end, 0.58 - edge))}`)
        }
        const grip = p.baby ? 1.12 : 1.35
        const turnTo = (Math.atan2(end[1] - j[1], end[0] - j[0]) * 180) / Math.PI - 90
        if (e[k + 'paintU']) {
          const p1 = at(a, j, 0.65), p2 = at(j, end, 0.35), q1 = at(p1, j, 0.5), q2 = at(j, p2, 0.5), mid = xy(at(q1, q2, 0.5))
          e[k + 'paintU'].setAttribute('d', `M ${xy(at(a, j, from))} L ${xy(p1)} Q ${xy(q1)} ${mid}`)
          e[k + 'paintF'].setAttribute('d', `M ${mid} Q ${xy(q2)} ${xy(p2)} L ${xy(at(j, end, 0.78 - p.line / 120))}`)
          e[k + 'printU']?.setAttribute('patternTransform', `translate(${xy(a)}) rotate(${(Math.atan2(u[1], u[0]) * 180) / Math.PI - 90})`)
          e[k + 'printF']?.setAttribute('patternTransform', `translate(${xy(j)}) rotate(${turnTo}) translate(0 ${-reach})`)
        }
        // and one line runs from the neck over the shoulder into its outer edge
        // (the higher the arm, the further along it joins, so the collar never juts out)
        const s0 = at(a, j, from), far = 16 * (1 - Math.max(0, u[1]))
        const out = [s0[0] - side * u[1] * 12.5 + u[0] * far, s0[1] + side * u[0] * 12.5 + u[1] * far]
        const scoop = !PORTRAIT_NECKS.includes(p.neck) || p.neck === 'scoop'
        const top = side > 0 ? [scoop ? -44 : -34, (scoop ? 190 : 189) + sh] : [scoop ? 41 : 32, 189 + sh]
        const h = Math.hypot(out[0] - top[0], out[1] - top[1]) * (0.28 + 0.22 * Math.max(0, u[1]))
        const slope = `M ${xy(top)} C ${xy([top[0] - side * h * 0.97, top[1] + h * 0.24])} ${xy([out[0] - u[0] * h, out[1] - u[1] * h])} ${xy(out)} L ${xy([out[0] + u[0] * 3.5, out[1] + u[1] * 3.5])}`
        // a raised arm also needs its armpit closed
        const pit = u[1] < 0.2 ? ` M ${xy([s0[0] + side * u[1] * 12.5 + u[0] * 2, s0[1] - side * u[0] * 12.5 + u[1] * 2])} L ${xy([side > 0 ? -59.8 : 57.8, 226 + sh])}` : ''
        e[k + 'slope'].setAttribute('d', slope + pit)
        for (const part of ['join', 'joinP']) e[k + part]?.setAttribute('d', `${slope} L ${xy(s0)} L ${xy(a)} Z${pit && `${pit} L ${xy(s0)} Z`}`)
        e[k + 'end'].setAttribute('transform', `translate(${end[0]} ${end[1]}) rotate(${turnTo}) scale(${side * grip * (q[k === 'armL' ? 'lt' : 'rt'] < 0 ? -1 : 1) * Math.max(0.6, Math.abs(q[k === 'armL' ? 'lt' : 'rt']))} ${grip})`)
        const spread = q[k === 'armL' ? 'ls' : 'rs'], curl = q[k === 'armL' ? 'lc' : 'rc']
        FINGERS.forEach(([x, n, fan], i) => {
          // a curled hand keeps its index finger out, along the jaw
          e[k + 'f' + i].setAttribute('d', finger(n * (1 - curl * (i === 3 ? 0 : 0.5))))
          e[k + 'f' + i].setAttribute('transform', `translate(${x} 8) rotate(${-fan * spread})`)
        })
        e[k + 'thumb'].setAttribute('transform', `rotate(${-14 * spread} 6.2 -5)`)
      }
      const cut = p.bottoms === 'shorts' ? 0.82 : 1.94
      for (const [k, side] of [['legL', -1], ['legR', 1]]) {
        if (p.baby) {
          // sitting, with both legs out to the front and the soles showing
          const a = [-1 + side * 24 + shift, 298 + sh], b = [-1 + side * 74, 322 + m * f.laugh * Math.sin(t * 9 + side) * 4]
          limb(k, a, b, 32, joint(a, b, 32, -side * 0.4), 1.94)
          e['foot' + k[3]]?.setAttribute('transform', `translate(${b[0] + side * 5} ${b[1]}) rotate(${side * (14 + m * Math.sin(t * 1.9 + side) * 4)})`)
          continue
        }
        const a = [-1 + side * 20.8 + shift, 312 + sh], b = [-1 + side * (27 - f.sad * 5), p.young ? 452 : 508], half = p.young ? 72 : 100
        limb(k, a, b, half, joint(a, b, half, -side * 0.15), cut)
        e[k + 'end'].setAttribute('transform', `translate(${b[0]} ${b[1]}) scale(${-side} 1)`)
      }
      const flare = s.sway * 0.8 + shift * -0.8
      e.skirt.setAttribute('d', `M -47,299 C -51,330 ${-62 + flare * 0.5},376 ${-67 + flare},410 C ${-40 + flare},420 ${36 + flare},420 ${65 + flare},410 C ${60 + flare * 0.5},376 49,330 45,299 Z`)
      e.pleats.setAttribute('d', `M -18,334 L ${-25 + flare},404 M 17,334 L ${23 + flare},404`)
      e.listen.setAttribute('transform', 'translate(10 0)')
    } else {
      e.upper.removeAttribute('transform')
      e.listen.removeAttribute('transform')
    }

    // small marks that go with a mood
    for (const key of MARKS) e[key].style.opacity = f[key] < 0.02 ? 0 : f[key]
    const each = (key, fn) => { if (f[key] > 0.02) [...e[key].children].forEach(fn) }
    each('think', (q, i) => q.setAttribute('transform', `translate(${[66, 79, 98][i]} ${[44, 29, 10][i]}) scale(${0.9 + m * 0.16 * Math.sin(t * 4 - i * 0.9)})`))
    each('listen', (q, i) => { q.style.opacity = m ? 0.25 + 0.75 * Math.max(0, Math.sin(t * 4 - i * 0.9)) : 1 })
    each('sleepy', (q, i) => {
      const u = m ? (t * 0.35 + i / 3) % 1 : (i + 1) / 4
      q.setAttribute('transform', `translate(${70 + u * 34 + Math.sin(u * 7) * 3} ${46 - u * 42}) scale(${0.5 + u * 0.7})`)
      q.style.opacity = Math.sin(u * Math.PI)
    })
    each('love', (q, i) => {
      const u = m ? (t * 0.4 + i / 4) % 1 : 0.3 + i * 0.12
      q.setAttribute('transform', `translate(${[-84, 80, -98, 96][i] + Math.sin(u * 6 + i) * 4} ${110 - u * 90}) scale(${0.8 + u * 0.7})`)
      q.style.opacity = Math.sin(u * Math.PI)
    })
    each('surprised', (q, i) => q.setAttribute('transform', `rotate(${[-62, -50, -38, 38, 50, 62][i]} 0 98) translate(0 ${m * Math.sin(t * 7) * 1.5 - (H.wide || 0)})`))
    each('confused', (q) => q.setAttribute('transform', `translate(82 34) rotate(${8 + m * Math.sin(t * 3) * 9})`))
    each('sad', (q) => {
      const u = m ? (t * 0.45) % 1 : 0.4
      q.setAttribute('transform', `translate(-24 ${115 + u * u * 26}) scale(${Math.min(1, u * 4)})`)
      q.style.opacity = u > 0.8 ? (1 - u) * 5 : 1
    })
  }

  // Redraw at once when a prop changes, so a still portrait stays correct too.
  useLayoutEffect(() => {
    draw(0, paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  })

  useEffect(() => {
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0, last = 0, seen = true, frame = live.current.turn || 0
    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      // in a grid the tiles take turns, so twelve cost about as much as a few
      if (live.current.turn !== undefined && frame++ % (live.current.body === 'full' ? 3 : 2)) return
      // twenty-four drawings a second, like a film: smooth, and light work for a phone
      if (now - last < 38) return
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000))
      last = now
      draw(dt, false)
    }
    const sync = () => {
      cancelAnimationFrame(raf)
      // while it moves it is a layer of its own, so the page around it isn't painted again
      root.current.style.willChange = paused || quiet.matches || !seen ? '' : 'transform'
      if (paused || quiet.matches) draw(0, true)
      else if (seen) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    const move = (ev) => {
      if (!seen) return
      const r = root.current.getBoundingClientRect(), s = state.current
      const dx = (ev.clientX - r.left - r.width / 2) / 320, dy = (ev.clientY - r.top - r.height * 0.45) / 320
      const l = Math.max(1, Math.hypot(dx, dy))
      s.px = dx / l
      s.py = dy / l
    }
    const rest = () => { state.current.px = state.current.py = 0 }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      sync()
    })
    io.observe(root.current)
    quiet.addEventListener('change', sync)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', rest)
    sync()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      quiet.removeEventListener('change', sync)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', rest)
    }
    // draw reads everything through refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused])

  const full = o.body === 'full'
  const scene = hasScene(o.scene)
  const backdrop = scene ? 'none' : o.backdrop
  const scoop = !PORTRAIT_NECKS.includes(o.neck) || o.neck === 'scoop'
  const cut = scoop ? (full ? TORSO : SHIRT) : garment(o.neck, o.body, o.top)
  const cloth = full && o.baby ? roundTummy(cut) : cut
  const print = PRINTS[o.top]
  const low = full ? 309 : 246
  const painted = full && print && !SLEEVES[o.top] ? id + 'p' : null
  const banded = o.neck === 'cardigan' && o.top === 'bands'
  const wide = (HAIR[o.hair] || HAIR.wavy).wide || 0
  const ink = { stroke: o.lineColor, strokeWidth: o.line, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const pen = { ...ink, fill: 'none' }
  const shine = { ...pen, stroke: o.shineColor, strokeWidth: o.line * 0.75 }
  const curl = { ...ink, fill: o.shineColor, strokeWidth: o.line * 0.8 }
  const brow = o.line * (o.boldBrows ? 1.8 : 1)
  const mark = { fill: 'none', stroke: o.accentColor, strokeWidth: o.line * 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <div style={{ position: 'relative' }}>
      {scene && <InkScene key={o.scene} name={o.scene} body={o.body} ratio={o.sceneRatio} id={id} ink={o.lineColor} wash={o.backdropColor} accent={o.sceneColor} empty={!o.figure} bind={scenery} />}
      <svg
        ref={root}
        viewBox={scene ? sceneBox(o.body, o.sceneRatio).join(' ') : full ? '-40 -4 320 552' : '0 0 240 250'}
        width="100%"
        role="img"
        aria-label={`${o.figure ? 'Portrait' : 'Scene'}, ${mood}`}
        onClick={() => {
          state.current.laugh = 1.5
          onClick?.()
        }}
        style={{ display: 'block', cursor: 'pointer', overflow: 'visible', position: 'relative' }}
      >
        <defs>
          <clipPath id={id + 'f'}><path d={CLIPS[backdrop] || CLIPS.none} /></clipPath>
          <clipPath id={id + 's'}><path d={cloth} /></clipPath>
          {painted && (
            <pattern ref={set('bodyPrint')} id={id + 'p'} patternUnits="userSpaceOnUse" x="-76" y="188" width="150" height="114">
              <path d={print[0]} transform="translate(76 -188)" fill={print[2] ? o.patternColor : 'none'} stroke={print[2] ? 'none' : o.patternColor} strokeWidth={print[1]} strokeLinecap="round" strokeLinejoin="round" />
            </pattern>
          )}
          {painted && ['armLU', 'armLF', 'armRU', 'armRF'].map((k) => (
            <pattern key={k} ref={set(k.slice(0, 4) + 'print' + k[4])} id={painted + k} patternUnits="userSpaceOnUse" x="-15" y="0" width="30" height="138">
              <path d={SLEEVE_PRINTS[o.top]} transform="translate(15 -190)" fill={print[2] ? o.patternColor : 'none'} stroke={print[2] ? 'none' : o.patternColor} strokeWidth={print[1]} strokeLinecap="round" strokeLinejoin="round" />
            </pattern>
          ))}
          <clipPath id={id + 'm'}><path ref={set('mouthClip')} /></clipPath>
        </defs>
        {backdrop === 'circle' && <circle cx="120" cy={full ? 262 : 138} r={full ? 156 : 112} fill={o.backdropColor} />}
        {backdrop === 'square' && <rect x={full ? -32 : 8} y={full ? 36 : 26} width={full ? 304 : 224} height={full ? 508 : 224} rx="28" fill={o.backdropColor} />}
        <g clipPath={full ? undefined : `url(#${id}f)`} style={{ display: o.figure ? '' : 'none' }}>
          <g transform={full && o.baby ? 'translate(120 530) scale(0.7) translate(0 -346)' : full && o.young ? 'translate(120 530) scale(0.84) translate(0 -466)' : 'translate(120 8)'}>
            {full && (
              <g>
                {['legL', 'legR'].map((k) => (
                  <Limb
                    key={k}
                    k={k}
                    set={set}
                    o={o}
                    skin={24}
                    width={o.bottoms === 'shorts' ? 46 : 42}
                    cloth={o.bottoms === 'skirt' && !o.baby ? null : o.bottomColor}
                    end={!o.baby && <path d="M -11,-9 L 12,-9 C 15,0 15,9 13,14 L -27,14 C -32,4 -22,-2 -11,-9 Z M -28,9 H 13" fill={o.shoeColor} {...ink} />}
                  />
                ))}
                {o.baby && ['L', 'R'].map((k) => (
                  <g key={k} ref={set('foot' + k)}>
                    <ellipse rx="20" ry="24" fill={o.shoeColor} {...ink} />
                    <path d="M -11,-9 Q 0,-15 11,-9" {...pen} strokeWidth={o.line * 0.75} />
                  </g>
                ))}
                <g ref={set('hips')}>
                  {o.bottoms !== 'skirt' && !o.baby && <path d="M -22,302 H 20 V 330 H -22 Z" fill={o.bottomColor} />}
                    <g style={{ display: o.bottoms === 'skirt' && !o.baby ? '' : 'none' }}>
                    <path ref={set('skirt')} fill={o.bottomColor} {...ink} />
                    <path ref={set('pleats')} {...pen} strokeWidth={o.line * 0.75} />
                  </g>
                </g>
              </g>
            )}
            <g ref={set('upper')}>
              <g ref={set('backG')}>
                <path ref={set('wisps')} {...pen} strokeWidth={o.line * 0.75} />
                <path ref={set('back')} fill={o.hairColor} {...ink} />
                <path ref={set('backShine')} {...shine} strokeWidth={o.line} />
                <path ref={set('loops')} {...curl} />
              </g>
              <g ref={set('body')}>
                <path d={scoop ? 'M -20,140 C -19,160 -19,172 -22,179 C -27,187 -35,189 -46,192 L -3,216 L 43,191 C 33,189 25,186 20,178 C 18,172 18,160 20,140 Z' : NECK_SKIN} fill={o.skinColor} {...ink} />
                {o.neck === 'cardigan' && <path d={`M -23,190 C -14,212 12,212 21,190 L 18,${low} L -18,${low} Z`} fill={o.innerColor} {...ink} />}
                <path d={cloth} fill={o.topColor} />
                <g clipPath={`url(#${id}s)`} fill={o.patternColor} stroke={o.patternColor}>
                  {print && <path d={print[0]} fill={print[2] ? o.patternColor : 'none'} stroke={print[2] ? 'none' : o.patternColor} strokeWidth={print[1]} strokeLinecap="round" strokeLinejoin="round" />}
                  {banded && <path d={`M -24,187 C -19,204 -14,226 -14,${low} M 22,187 C 17,204 12,226 12,${low}`} fill="none" stroke={o.topColor} strokeWidth="15" />}
                  {banded && <path d={`M -31,187 C -26,204 -21,226 -21,${low} M 29,187 C 24,204 19,226 19,${low}`} {...pen} />}
                  {o.top === 'dots' && <path d={full ? FULL_DOTS : BUST_DOTS} stroke="none" />}
                  {(o.top === 'stripes' || o.top === 'checks') && (full ? [196, 209, 222, 235, 248, 261, 274, 287, 300, 313] : [196, 209, 222, 235]).map((y) => <path key={y} d={`M -80,${y + 4} Q 0,${y + 12} 80,${y + 4}`} fill="none" strokeWidth={o.top === 'checks' ? 2 : 4.5} />)}
                  {o.top === 'checks' && [-60, -44, -28, -12, 4, 20, 36, 52].map((x) => <path key={x} d={`M ${x * 0.9},185 L ${x},${full ? 335 : 250}`} fill="none" strokeWidth="2" />)}
                </g>
                {o.top === 'pocket' && (
                  <g clipPath={`url(#${id}s)`}>
                    <path d={SHIRT_INK} {...pen} strokeWidth={o.line * 0.8} />
                    {SHIRT_BUTTONS.map((y) => <circle key={y} cx="0" cy={y} r="2.3" fill={o.patternColor} {...ink} strokeWidth={o.line * 0.5} />)}
                  </g>
                )}
                <path d={full ? openShoulders(cloth) : cloth} {...pen} />
                {!scoop && !full && <path d="M -51,225 C -50,232 -49,240 -49,248 M 49,225 C 48,232 47,240 47,248" {...pen} />}
                {(o.neck === 'crew' || o.neck === 'ribbed') && <path d={NECK_BAND} fill={o.topColor} {...ink} />}
                {o.neck === 'ribbed' && <path d={NECK_RIBS} {...pen} strokeWidth={o.line * 0.6} />}
                {o.neck === 'collar' && o.top !== 'pocket' && <path d={`M 0,220 V ${low}`} {...pen} />}
                {o.neck === 'collar' && <path d={COLLAR} fill={o.topColor} {...ink} />}
                {o.baby && <path d={BIB} fill={o.innerColor} {...ink} />}
                {o.baby && <path d={HEART} transform="translate(-1 232) scale(1.3)" fill={o.accentColor} />}
              </g>
              <g ref={set('lockG')}><path ref={set('lock')} fill={o.hairColor} {...ink} /></g>
              <g ref={set('head')}>
                <g ref={set('ears')}>
                  <path d="M -41,92 C -50,86 -57,94 -55,103 C -53,112 -46,117 -40,113 Z" fill={o.skinColor} {...ink} />
                  <path d="M 44,92 C 53,86 60,94 58,103 C 56,112 49,117 43,113 Z" fill={o.skinColor} {...ink} />
                  <path d="M -50,98 C -46,98 -46,102 -48,106" {...pen} strokeWidth={o.line * 0.75} />
                  <path d="M 53,98 C 49,98 49,102 51,106" {...pen} strokeWidth={o.line * 0.75} />
                  <g style={{ display: o.earrings ? '' : 'none' }} fill="none" stroke={o.earringColor} strokeWidth="3">
                    <g transform="translate(-50 115)"><g ref={set('ringL')}><circle cy="6" r="5" /></g></g>
                    <g transform="translate(53 115)"><g ref={set('ringR')}><circle cy="6" r="5" /></g></g>
                  </g>
                </g>
                <path d={o.baby ? BABY_HEAD : HEAD} fill={o.skinColor} {...ink} />
                <path ref={set('beard')} fill={o.beardColor} />
                {/* a beard lighter than the ink needs the jaw line drawn round it */}
                {o.beard === 'full' && o.beardColor !== o.hairColor && <path d="M -44,104 C -41,140 -28,163 2,163 C 31,163 45,140 47,106" {...pen} />}
                <g ref={set('face')}>
                  <g ref={set('blush')} fill={o.blushColor}>
                    <ellipse cx="-29" cy="120" rx="8" ry="5" />
                    <ellipse cx="32" cy="119" rx="8" ry="5" />
                  </g>
                  {[['L', -17, 103], ['R', 20, 102]].map(([side, x, y]) => (
                    <g key={side} transform={`translate(${x} ${y})`}>
                      <ellipse ref={set('eye' + side)} rx={o.baby ? 5 : o.young ? 4.4 : 3.7} ry="5.8" fill={o.lineColor} />
                      <path ref={set('lid' + side)} {...pen} />
                      {o.lashes && <path d={side === 'L' ? 'M -3,-4 Q -6,-4 -8,-7' : 'M 3,-4 Q 6,-4 8,-7'} {...pen} strokeWidth={o.line * 0.8} />}
                    </g>
                  ))}
                  <path ref={set('browL')} d="M -6,1.5 Q 0,-2.5 6,0" {...pen} stroke={o.browColor} strokeWidth={brow} />
                  <path ref={set('browR')} d="M -6,0 Q 0,-2.5 6,1.5" {...pen} stroke={o.browColor} strokeWidth={brow} />
                  {WRINKLES[o.wrinkles] && <path d={WRINKLES[o.wrinkles]} {...pen} strokeWidth={o.line * 0.6} opacity="0.55" />}
                  <g ref={set('nose')}><path d={NOSES[o.nose] || NOSES.hook} {...pen} strokeWidth={o.line * 1.15} /></g>
                  {o.freckles && <path d="M -32,115 h .1 M -28,117.5 h .1 M -24,115 h .1 M -29,121 h .1 M 27,114 h .1 M 31,117 h .1 M 35,114 h .1 M 32,120.5 h .1" {...pen} strokeWidth={o.line * 0.65} />}
                  {o.beard === 'moustache' && <path d={MOUSTACHE} fill={o.beardColor} />}
                  <g transform="translate(1 2)">
                    {/* bare skin around the lips, so the mouth reads inside a beard */}
                    <path ref={set('lips')} style={{ display: o.beard === 'full' ? '' : 'none' }} fill={o.skinColor} stroke={o.skinColor} strokeWidth="13" strokeLinejoin="round" />
                    <path ref={set('mouth')} fill={o.mouthColor} {...ink} />
                    <g clipPath={`url(#${id}m)`}><ellipse ref={set('tongue')} rx="9" ry="6" fill={o.tongueColor} /></g>
                  </g>
                  <g ref={set('sad')}><path d="M 0,-6 C 5,0 5,6 0,6 C -5,6 -5,0 0,-6 Z" fill={o.accentColor} /></g>
                </g>
                <path ref={set('front')} fill={o.hairColor} />
                <path ref={set('fringe')} {...pen} />
                <path ref={set('shine')} {...shine} />
                <path ref={set('frontLoops')} {...curl} />
                <g ref={set('specs')}>
                  {o.glasses && (
                    <g fill="none" stroke={o.glassesColor} strokeWidth={o.line * 1.05} strokeLinecap="round">
                      {o.glassesShape === 'square' ? (
                        <path d="M -34,94 Q -18,90 -3,95 C -2,110 -7,117 -18,117 C -30,117 -34,110 -34,94 Z M 37,93 Q 21,89 6,94 C 5,109 10,116 21,116 C 33,116 37,109 37,93 Z" />
                      ) : (
                        [[-17, 103], [20, 102]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={o.glassesShape === 'large' ? 16.5 : 14} />)
                      )}
                      <path d="M -3,101 Q 1.5,97 6,101 M -31,101 L -43,97 M 34,100 L 46,96" />
                    </g>
                  )}
                </g>
              </g>
              {full && ['armL', 'armR'].map((k) => (
                  <Limb
                    key={k}
                    k={k}
                    set={set}
                    o={o}
                    shoulder
                    skin={16}
                    width={25}
                    cloth={o.topColor}
                    pattern={SLEEVES[o.top] || (print ? 'plain' : o.top)}
                    paint={painted}
                    rim={o.topColor === o.lineColor ? `url(#${id}s)` : null}
                    end={(
                      <g fill={o.skinColor} {...ink} strokeWidth={o.line * 0.65}>
                        <path ref={set(k + 'thumb')} d="M 6.2,-5 C 8.5,-1 13,4 14.2,10 C 14.8,13.4 11.4,14.6 9.8,11.8 L 3,7" />
                        {FINGERS.map((_, i) => <path key={i} ref={set(k + 'f' + i)} />)}
                        <path d="M -6.3,-4 C -7,0 -8.6,4 -8.4,9 Q 0,11.5 8.4,9 C 8.6,5 7,1 5,-4 Z" stroke="none" />
                        <path d="M -6.3,-4 C -7,0 -8.6,4 -8.4,9 M 8.4,9 C 8.5,7.5 8.3,6 8,4.6" />
                      </g>
                    )}
                  />
              ))}
              <g transform={full && o.baby ? 'translate(0 -36) scale(1.48)' : full && o.young ? 'translate(0 -20) scale(1.2)' : `translate(0 ${full ? 14 : 10})`}>
            <g transform={`translate(${wide} 0)`}><g ref={set('think')} fill={o.accentColor}>{[3.2, 5.2, 8.5].map((r) => <circle key={r} r={r} />)}</g></g>
              <g transform={`translate(${wide} 0)`}><g ref={set('listen')} {...mark}>{[0, 1, 2].map((i) => <path key={i} d={`M ${82 + i * 9},${92 - i * 6} Q ${88 + i * 11},103 ${82 + i * 9},${114 + i * 6}`} />)}</g></g>
              <g transform={`translate(${wide} 0)`}><g ref={set('sleepy')} {...mark}>{[0, 1, 2].map((i) => <path key={i} d="M -6,-7 H 6 L -6,7 H 6" />)}</g></g>
              <g ref={set('love')} fill={o.accentColor}>{[0, 1, 2, 3].map((i) => <path key={i} d={HEART} />)}</g>
              <g ref={set('surprised')} {...mark}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={i % 3 === 1 ? 'M 0,6 V -8' : 'M 0,6 V -2'} />)}</g>
              <g transform={`translate(${wide} 0)`}><g ref={set('confused')} {...mark} strokeWidth={o.line * 1.5}><path d="M -7,-8 C -6,-18 9,-17 8,-7 C 7,-1 0,0 0,7 M 0,15 V 15.2" /></g></g>
            </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

export default function InkPortrait({
  mood = 'auto', // 'auto' or one of PORTRAIT_MOODS
  layout = 'single', // 'single' | 'grid'
  body = 'full', // 'bust' | 'full'
  hair = 'wavy', // see PORTRAIT_HAIR
  top = 'dots', // see PORTRAIT_TOPS
  bottoms = 'trousers', // full body only, see PORTRAIT_BOTTOMS
  neck = 'scoop', // see PORTRAIT_NECKS
  nose = 'hook', // see PORTRAIT_NOSES
  beard = 'none', // see PORTRAIT_BEARDS
  young = false, // a child's proportions
  baby = false, // a baby's: sitting down in a bib, whatever `young` and `bottoms` say
  wrinkles = 'none', // see PORTRAIT_WRINKLES
  boldBrows = false,
  lashes = false,
  freckles = false,
  glasses = false,
  glassesShape = 'round', // see PORTRAIT_GLASSES
  earrings = false,
  blush = true,
  follow = true, // turn towards the pointer
  backdrop = 'none', // see PORTRAIT_BACKDROPS
  backdropColor = '#ffe3d3',
  scene = 'none', // scenery instead of a backdrop, see PORTRAIT_SCENES in InkScenes.jsx
  figure = true, // false leaves the scene empty
  sceneRatio = '16:9', // any 'width:height', or 'auto' for a snug panel
  sceneColor = '#f2a93b', // its accent; the rest uses backdropColor and lineColor
  hairColor = '#7a3b2a',
  shineColor = '#c98058', // light strands and open curls in the hair
  beardColor = hairColor,
  skinColor = '#f9d5bb',
  topColor = '#ff6f5e',
  patternColor = '#fff1e2',
  innerColor = '#ffffff', // the tee under a cardigan
  bottomColor = '#3f5a8a',
  shoeColor = '#ffd35c',
  lineColor = '#2b1f24',
  browColor = lineColor,
  accentColor = '#ff6f5e',
  blushColor = '#ff9f8c',
  glassesColor = '#2b1f24',
  earringColor = '#f2a93b',
  mouthColor = '#7a2230',
  tongueColor = '#ff8f8a',
  line = 2.6,
  speed = 1,
  size = 340, // bust width; a full body is drawn narrower so it stays a sensible height
  label = true,
  onClick,
  className,
  style,
}) {
  const [step, setStep] = useState(0)
  const auto = mood === 'auto' && layout !== 'grid'
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setStep((s) => s + 1), 2800 / speed)
    return () => clearInterval(id)
  }, [auto, speed])
  const look = { figure, body, young: young && !baby, baby, wrinkles, beardColor, browColor, hair, top, neck, nose, beard, boldBrows, lashes, freckles, glassesShape, shineColor, innerColor, bottoms, bottomColor, shoeColor, glasses, earrings, blush, follow, backdrop, backdropColor, scene, sceneRatio, sceneColor, hairColor, skinColor, topColor, patternColor, lineColor, accentColor, blushColor, glassesColor, earringColor, mouthColor, tongueColor, line, speed, onClick }
  const tag = { textAlign: 'center', font: '600 13px/1.3 system-ui, sans-serif', color: '#7a7883', textTransform: 'capitalize', marginTop: 8 }
  const wide = hasScene(scene)
  if (layout === 'grid') {
    return (
      <div className={className} style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${wide ? Math.min(230, sceneBox(body, sceneRatio)[2] * (body === 'full' ? 0.3 : 0.5)) : body === 'full' ? 88 : 118}px), 1fr))`, gap: '20px 18px', width: '100%', maxWidth: body === 'full' ? 700 : 860, padding: 16, boxSizing: 'border-box', ...style }}>
        {PORTRAIT_MOODS.map((m, i) => (
          <div key={m}>
            <Portrait mood={m} {...look} turn={i} />
            {label && <div style={{ ...tag, fontSize: 12 }}>{m}</div>}
          </div>
        ))}
      </div>
    )
  }
  const now = auto ? PORTRAIT_MOODS[step % PORTRAIT_MOODS.length] : mood
  return (
    <div className={className} style={{ width: (body === 'full' ? size * 0.75 : size) * (wide ? sceneBox(body, sceneRatio)[2] / (body === 'full' ? 320 : 240) : 1), maxWidth: '100%', ...style }}>
      <Portrait mood={now} {...look} />
      {label && <div style={tag}>{now}</div>}
    </div>
  )
}
