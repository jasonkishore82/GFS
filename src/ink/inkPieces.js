// Extra hair, facial hair, necklines and prints for InkPortrait.
// Hair paths only use "x,y" pairs, so the rig can bend every point.
// back: behind the head. fringe: the cut edge over the forehead. lock: hair that
// falls in front of the shoulders. shine/backShine: light strands. wisps: loose
// ink strands. loops/frontLoops: little open curls. wide: extra room for the marks.
const f1 = (n) => n.toFixed(1)
const noise = (i) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453
  return v - Math.floor(v)
}

const loop = (x, y, r, a) => {
  const c = Math.cos(a), s = Math.sin(a), k = r * 0.85
  const p = (u, v) => `${f1(x + u * c - v * s)},${f1(y + u * s + v * c)}`
  return `M ${p(-r, 0)} C ${p(-r, -k)} ${p(r, -k)} ${p(r, 0)} C ${p(r, k)} ${p(-r, k)} ${p(-r, 0)} Z`
}
const AFRO_LOOPS = Array.from({ length: 40 }, (_, i) => {
  const a = Math.PI * (0.72 + (i / 39) * 1.56), r = 68 + noise(i) * 6
  return loop(1 + Math.cos(a) * r * 1.06, 84 + Math.sin(a) * r * 0.97, 5 + noise(i + 50) * 2.2, a + 0.5 + noise(i + 20) * 1.6)
}).join(' ')
const AFRO_FRINGE = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI * (1.03 + (i / 12) * 0.94)
  return loop(1.5 + Math.cos(a) * 45, 99 + Math.sin(a) * 29, 4 + noise(i + 9) * 1.6, a + 0.6 + noise(i + 3) * 1.6)
}).join(' ')

export const MORE_HAIR = {
  // a girl's two bunches; the ties take the look's shineColor
  pigtails: {
    back: 'M -48,104 C -62,100 -84,112 -87,138 C -89,158 -80,174 -68,182 C -60,172 -54,156 -53,138 C -52,126 -50,116 -46,110 Z M 50,104 C 64,100 86,112 89,138 C 91,158 82,174 70,182 C 62,172 56,156 55,138 C 54,126 52,116 48,110 Z M -30,28 C -12,14 26,14 42,34 C 56,48 56,72 54,96 C 52,106 46,112 38,114 L -36,114 C -46,112 -51,106 -52,96 C -55,70 -52,42 -30,28 Z',
    fringe: 'M -46,97 C -42,90 -40,84 -38,79 C -22,83 22,83 40,79 C 43,84 46,90 49,97',
    loops: 'M -62,104 C -56,102 -51,106 -51,112 C -52,118 -58,121 -64,118 C -69,114 -68,106 -62,104 Z M 64,104 C 58,102 53,106 53,112 C 54,118 60,121 66,118 C 71,114 70,106 64,104 Z',
  },
  parted: {
    back: 'M -46,100 C -54,78 -56,52 -42,36 C -28,18 4,12 24,20 C 31,23 35,27 37,33 C 51,38 56,56 53,78 C 52,88 50,95 48,100 Z',
    fringe: 'M -46,98 C -42,92 -41,82 -39,71 C -25,73 -10,72 1,68 L -1,72 C 14,71 29,63 35,48 C 40,60 42,78 44,91 L 49,98',
    wisps: 'M 33,30 C 37,24 41,21 46,20 M 37,33 C 40,29 43,28 46,28',
  },
  layered: {
    back: 'M 14,26 C -8,10 -38,20 -46,44 C -52,58 -56,62 -55,78 C -54,90 -66,98 -66,112 C -66,124 -58,128 -64,138 C -74,152 -66,172 -46,172 C -34,172 -26,168 -20,164 L 20,164 C 28,170 40,174 52,170 C 70,164 72,146 62,136 C 58,130 70,122 68,108 C 66,94 54,90 54,76 C 56,58 50,32 34,27 C 27,24 20,24 14,26 Z',
    fringe: 'M -46,98 C -39,88 -33,70 -21,57 C -23,72 -19,82 -11,87 C -15,76 -15,66 -11,57 C -11,72 -5,82 3,86 C -2,76 -3,66 0,57 C 2,72 9,82 17,85 C 13,78 10,68 11,57 C 18,74 30,88 49,98',
    shine: 'M 24,43 C 27,54 33,62 40,67',
    backShine: 'M -54,120 C -46,128 -64,138 -55,148 C -53,151 -50,152 -48,152 M 54,118 C 47,128 66,138 57,148 C 55,151 52,152 50,152',
    wisps: 'M -48,36 C -38,16 -14,8 6,15 M -62,84 C -74,92 -76,108 -70,116 M 73,134 C 84,144 78,162 68,166',
  },
  quiff: {
    back: 'M -47,100 C -52,90 -54,80 -59,72 C -64,62 -62,52 -54,47 C -36,38 -20,16 8,16 C 22,16 31,22 35,30 C 50,30 57,46 56,66 C 56,82 54,92 52,100 Z',
    fringe: 'M -46,99 L -42,97 L -41,80 C -20,81 -9,74 0,64 C 8,55 18,52 27,58 C 36,57 41,64 42,76 L 43,97 L 49,98',
  },
  brushed: {
    back: 'M -47,100 C -55,78 -59,56 -52,46 C -47,39 -42,37 -37,36 C -30,18 2,12 23,8 C 29,8 28,13 25,16 C 33,12 39,16 35,22 C 43,21 46,27 41,32 C 54,38 57,56 53,78 C 52,88 50,95 48,100 Z',
    fringe: 'M -46,98 C -42,92 -42,88 -41,82 C -40,70 -39,60 -29,54 C -14,57 -5,61 8,61 C 20,60 28,56 33,49 C 40,60 42,74 43,85 L 49,98',
    shine: 'M -10,46 C 4,40 14,32 22,23 M 3,50 C 16,45 26,36 33,28 M -20,38 C -12,36 -4,31 2,26 M 33,49 C 36,45 38,41 39,37',
    wisps: 'M -41,36 C -44,32 -48,31 -51,33 M -37,34 C -39,28 -42,26 -45,26',
  },
  sideswept: {
    back: 'M -46,100 C -57,80 -60,54 -44,36 C -28,14 8,10 31,18 C 37,21 39,27 37,34 C 53,36 60,56 55,78 C 54,88 51,96 48,100 Z',
    fringe: 'M -46,99 L -42,96 L -42,79 C -28,81 -14,80 0,75 L -6,81 C 14,82 34,75 37,56 C 42,64 43,80 44,96 L 49,98',
    shine: 'M 1,75 C 9,72 15,68 19,63',
    wisps: 'M 29,11 C 37,13 42,21 39,30',
  },
  // a heap of curls swept to one side, short over the ears
  swept: {
    back: 'M -46,100 C -51,90 -52,82 -51,75 C -62,77 -71,67 -67,56 C -74,46 -67,32 -55,33 C -55,20 -41,11 -29,17 C -22,5 -4,2 6,9 C 16,3 31,8 33,18 C 45,18 54,29 51,40 C 60,50 58,68 55,80 C 54,90 51,96 49,102 Z',
    fringe: 'M -46,100 L -42,97 C -43,88 -43,79 -42,71 C -36,77 -27,76 -23,69 C -17,76 -6,76 -2,68 C 4,74 14,72 17,64 C 23,68 31,67 34,60 C 39,68 41,79 43,93 L 45,101 L 49,98',
    shine: 'M -60,60 C -62,48 -50,40 -42,47 C -37,52 -42,59 -48,57 M -47,35 C -37,24 -25,28 -22,38 C -21,46 -30,49 -34,44 M -18,22 C -8,12 6,16 8,27 C 9,36 -1,39 -5,33 M 17,20 C 27,18 35,27 32,36 C 29,43 21,42 20,36 M -31,63 C -23,53 -9,53 -4,60 M 4,57 C 10,46 23,46 28,54 M -14,50 C -6,42 4,42 10,46 M 43,39 C 49,47 50,58 48,68',
    wisps: 'M -67,37 C -74,45 -76,54 -72,64 M -37,12 C -35,6 -31,3 -25,4 M 35,14 C 41,12 46,15 49,21',
  },
  // the swept curls again, thinner and further back with age
  thinning: {
    back: 'M -46,102 C -53,94 -55,84 -52,76 C -60,72 -60,60 -52,57 C -54,46 -45,38 -36,41 C -32,30 -18,28 -11,34 C -3,26 12,27 17,35 C 27,31 38,38 37,47 C 47,50 52,59 49,67 C 57,72 58,84 54,91 C 54,96 52,100 49,104 Z',
    fringe: 'M -46,102 L -42,99 C -41,88 -43,78 -38,68 C -33,62 -27,64 -23,58 C -16,61 -7,60 -2,55 C 5,59 14,57 19,52 C 28,56 36,64 40,74 C 43,82 42,92 45,102 L 49,98',
    shine: 'M -46,60 C -44,51 -35,49 -31,54 M -25,45 C -18,38 -9,40 -7,47 M 2,42 C 9,36 18,39 20,46 M 31,49 C 38,51 42,57 42,63',
    wisps: 'M -34,37 C -33,31 -29,28 -24,29 M 18,31 C 23,27 29,28 32,33',
  },
  // a baby's first curls, with one on top that already falls the same way
  tuft: {
    back: 'M -46,98 C -52,88 -53,78 -49,70 C -55,62 -49,50 -40,51 C -38,41 -27,36 -19,39 C -24,28 -17,16 -5,17 C 6,18 9,30 1,34 C 12,32 24,34 28,42 C 39,42 46,51 45,60 C 53,66 54,82 49,98 Z',
    fringe: 'M -46,96 C -45,86 -44,78 -40,70 C -34,74 -27,72 -24,66 C -18,71 -9,70 -5,63 C 2,69 12,68 17,62 C 23,67 31,68 35,66 C 41,74 45,86 49,97',
    shine: 'M -13,31 C -15,24 -7,20 -3,25 C -1,29 -5,31 -7,29 M -39,61 C -36,53 -28,52 -25,57 M 13,50 C 19,45 27,48 28,54',
  },
  buzz: {
    back: 'M -46,96 C -53,66 -45,40 -24,29 C -4,20 24,22 40,36 C 54,50 56,74 53,100 L -40,100 Z',
    fringe: 'M -46,94 C -46,84 -45,77 -42,71 C -39,65 -33,63 -25,63 C -9,59 11,59 27,62 C 33,63 36,66 36,72 C 36,78 36,82 37,86 C 38,93 39,98 41,103 L 49,98',
  },
  straight: {
    back: 'M -2,18 C -38,18 -56,52 -59,92 C -62,130 -67,160 -73,192 C -75,203 -70,206 -60,204 L -40,200 L 40,200 L 60,180 C 62,140 62,110 58,88 C 52,48 34,18 -2,18 Z',
    lockOn: 'bust', // the arms of a full body need the room
    lock: 'M 16,130 C 18,160 14,190 12,212 C 11,230 26,237 42,236 C 62,234 71,222 69,202 C 68,170 64,130 57,90 C 46,100 30,110 16,130 Z',
    fringe: 'M -46,98 C -26,90 -7,72 -1,45 C 6,72 28,90 49,98',
    shine: 'M -36,89 C -20,80 -9,66 -4,50 M 39,89 C 22,80 8,66 3,50',
    wisps: 'M -66,132 C -69,158 -76,182 -81,206 M 65,112 C 69,130 72,148 73,164',
  },
  waves: {
    back: 'M 4,24 C -8,14 -32,16 -38,34 C -46,50 -62,54 -63,76 C -63,92 -58,100 -64,114 C -72,128 -80,138 -76,156 C -70,170 -60,176 -50,176 L 50,176 C 64,174 78,166 78,152 C 78,138 68,130 64,116 C 60,102 66,92 62,76 C 58,60 48,56 44,42 C 38,20 18,15 4,24 Z',
    lock: 'M -44,96 C -60,104 -62,110 -65,117 C -76,132 -81,144 -77,157 C -72,168 -82,178 -78,190 C -74,204 -56,206 -49,199 C -42,208 -27,206 -25,196 C -14,196 -12,184 -18,176 C -24,164 -14,152 -16,132 Z M 46,96 C 62,104 62,110 65,117 C 76,130 81,144 78,155 C 90,166 86,186 74,188 C 68,198 54,197 48,190 C 40,198 25,194 23,184 C 14,178 21,168 20,158 C 20,148 16,144 16,132 Z',
    fringe: 'M -46,98 C -34,90 -6,80 3,45 C 9,62 28,66 34,82 C 38,89 44,94 49,98',
    shine: 'M -38,88 C -22,80 -8,68 -2,50 M 9,52 C 16,62 30,66 37,78',
    wisps: 'M -44,30 C -36,14 -20,10 -8,14 M -69,74 C -70,90 -64,100 -70,112 C -78,126 -87,138 -84,154 M 68,74 C 72,90 66,100 71,112 C 78,126 86,136 85,150',
    wide: 6,
  },
  afro: {
    back: 'M 1,16 C 42,16 74,46 74,84 C 74,114 62,138 40,143 C 24,146 -22,146 -38,143 C -60,138 -72,112 -72,84 C -72,46 -40,16 1,16 Z',
    fringe: 'M -46,100 C -42,84 -20,70 2,70 C 24,70 44,84 49,99',
    loops: AFRO_LOOPS,
    frontLoops: AFRO_FRINGE,
    wide: 18,
  },
}

export const BEARD = 'M -45,90 C -44,134 -31,163 2,163 C 33,163 48,136 48,92 C 45,104 43,112 36,119 C 29,124 24,124 18,123 C 12,121 6,123 1,125 C -4,123 -10,121 -16,123 C -22,124 -28,124 -34,119 C -41,112 -43,104 -45,90 Z'
export const MOUSTACHE = 'M 1,127 C -6,121 -16,124 -21,132 C -12,134 -4,133 1,129 C 6,133 14,134 23,132 C 18,124 8,121 1,127 Z'

// Clothes: one outline per neckline, for the bust or the full torso.
const LEFT = { bust: 'C -48,192 -71,206 -72,246', full: 'C -52,191 -62,200 -61,214 C -57,246 -51,268 -48,306' }
const RIGHT = { bust: 'C 69,206 46,192 22,187', full: 'C 49,268 55,246 59,214 C 60,200 50,191 22,187' }
export const garment = (neck, body, top) => {
  const b = body === 'full' ? 'full' : 'bust', low = b === 'full' ? 309 : 246
  // a buttoned shirt hangs over the trousers with a curved tail
  const hem = b !== 'full' ? 'L 70,246' : top === 'pocket' ? 'L -48.5,314 C -40,328 -20,333 -1,333 C 18,333 38,328 46.5,314 L 46,306' : 'Q -1,316 46,306'
  if (neck === 'cardigan') return `M -24,187 ${LEFT[b]} L -14,${low} C -14,226 -19,204 -24,187 Z M 12,${low} L ${b === 'full' ? '46,306' : '70,246'} ${RIGHT[b]} C 17,204 12,226 12,${low} Z`
  const edge = { wrap: 'C 18,206 12,222 5,234 C -8,222 -18,206 -24,187', collar: 'L 0,220 L -24,187' }[neck] || 'C 14,204 -16,204 -24,187'
  return `M -24,187 ${LEFT[b]} ${hem} ${RIGHT[b]} ${edge} Z`
}
// The same outline without the shoulders: on the full body the arms draw those.
export const openShoulders = (d) => d
  .replace('C -52,191 -62,200 -61,214', 'L -34,189 M -59.8,226')
  .replace('55,246 59,214', '55,246 57.8,226')
  .replace('C 60,200 50,191 22,187', 'M 32,189 L 22,187')
  .replace('C -56,193 -62,202 -61,214', 'M -59.8,226')
  .replace('C 60,202 54,193 41,189', 'M 41,189')
  .replace(/ Z/g, '')
export const NECK_SKIN = 'M -20,140 C -19,160 -19,174 -21,184 L -24,188 L -2,236 L 5,236 L 22,188 L 19,184 C 18,174 18,160 20,140 Z'
export const NECK_BAND = 'M -20,183 C -14,201 12,201 18,183 L 28,189 C 18,215 -20,215 -30,189 Z'
const curve = (a, b, c, d, u) => [0, 1].map((i) => f1((1 - u) ** 3 * a[i] + 3 * (1 - u) ** 2 * u * b[i] + 3 * (1 - u) * u * u * c[i] + u ** 3 * d[i]))
export const NECK_RIBS = Array.from({ length: 13 }, (_, i) => {
  const u = (i + 1) / 14
  return `M ${curve([-20, 183], [-14, 201], [12, 201], [18, 183], u)} L ${curve([-30, 189], [-20, 215], [18, 215], [28, 189], u)}`
}).join(' ')
export const COLLAR = 'M -18,179 C -26,181 -31,187 -29,196 L -19,215 L -8,203 C -13,197 -17,189 -18,179 Z M 16,179 C 24,181 29,187 27,196 L 18,215 L 8,203 C 12,197 15,189 16,179 Z'

// Prints, each as one path over the whole torso: [path, line width, filled]
const grid = (dx, dy, draw) => {
  let d = '', n = 0
  for (let r = 0, y = 188; y < 330; y += dy, r++) for (let x = -76 + (r % 2) * (dx / 2); x < 78; x += dx) d += draw(x, y, n++)
  return d
}
const HEARTS = grid(24, 15, (x, y, i) => {
  const a = x + noise(i) * 4, b = y + noise(i + 30) * 3
  const p = (u, v) => `${f1(a + u)},${f1(b + v)}`
  return `M ${p(0, 4)} C ${p(-6, 0)} ${p(-4, -5)} ${p(0, -1)} C ${p(4, -5)} ${p(6, 0)} ${p(0, 4)} Z `
})
// feathery sprigs and veined leaves, turn about
const LEAVES = grid(25, 22, (x, y, i) => {
  const a = noise(i + 4) * 2.4 - 1.2, c = Math.cos(a), s = Math.sin(a)
  const p = (u, v) => `${f1(x + u * c - v * s)},${f1(y + u * s + v * c)}`
  if (i % 2) return `M ${p(0, 11)} L ${p(0, -10)} ` + [-7, -3, 1, 5].map((v) => `M ${p(-6, v - 4)} L ${p(0, v)} L ${p(6, v - 4)} `).join('')
  return `M ${p(0, 10)} C ${p(-8, 3)} ${p(-6, -5)} ${p(0, -10)} C ${p(6, -5)} ${p(8, 3)} ${p(0, 10)} L ${p(0, -6)} M ${p(-4, 0)} L ${p(0, 4)} L ${p(4, 0)} M ${p(-3, -4)} L ${p(0, -1)} L ${p(3, -4)} `
})
let FAIRISLE = ''
for (let y = 188, r = 0; y < 330; y += 19, r++) {
  FAIRISLE += `M -80,${y} H 80 M -80,${y + 4} H 80 `
  for (let x = -78; x < 80; x += 4) FAIRISLE += `M ${x},${y + 2} h .6 `
  for (let x = -76; x < 80; x += 12) {
    FAIRISLE += r % 2
      ? `M ${x},${y + 11.5} l 4,-4.5 l 4,4.5 l -4,4.5 Z M ${x + 3.6},${y + 11.5} h .8 M ${x + 10},${y + 7} v 1 M ${x + 10},${y + 11} v 1 M ${x + 10},${y + 15} v 1 `
      : `M ${x},${y + 15} l 6,-7 l 6,7 M ${x + 3},${y + 16} l 3,-3.5 l 3,3.5 M ${x},${y + 8} v 2 `
  }
}
const CABLES = [214, 232, 250, 268, 286].flatMap((y) => [-38, -13, 13, 37].map((c) => {
  const x = f1(c * (1 - (y - 214) * 0.0024)) // the columns narrow with the jumper
  return `M ${f1(x - 2)},${y + 2} l 4,-4 M ${x},${y + 4} l 4,-4 `
})).join('')
const KNIT_DOTS = grid(3.6, 2.6, (x, y) => `M ${f1(x)},${f1(y)} h .1 `)
export const PRINTS = {
  stipple: [grid(6, 4.4, (x, y, i) => `M ${f1(x + noise(i) * 1.2)},${f1(y + noise(i + 7))} h .8 `), 1.9],
  speckle: [grid(7, 5.6, (x, y, i) => `M ${f1(x + noise(i) * 3)},${f1(y + noise(i + 7) * 2.4)} l ${f1(noise(i + 3) - 0.5)},1.6 `), 2.1],
  knit: [KNIT_DOTS + CABLES, 1.15],
  hearts: [HEARTS, 0, true],
  leaves: [LEAVES, 1.4],
  fairisle: [FAIRISLE, 1.25],
  bands: [[214, 218.5, 223, 227.5].map((y) => `M -80,${y + 2} Q -46,${y - 3} -10,${y + 3} M 78,${y + 2} Q 44,${y - 3} 8,${y + 3}`).join(' '), 2],
  // a plain shirt: only the stitching on its pocket, the rest is drawn in ink (SHIRT_INK)
  pocket: ['M 20.5,236.5 L 40.5,235.5', 1.3],
  bars: [[206, 225, 244, 263, 282, 301].map((y) => `M -80,${y - 3} Q 0,${y + 7} 80,${y - 3}`).join(' '), 4.2],
}
// On the full body these follow the sleeve as dashes; other prints are painted on.
// `pocket` has plain sleeves, rolled into a cuff below the elbow.
export const SLEEVES = { bands: 'bands', bars: 'stripes', pocket: 'plain' }
// the shirt's button band and chest pocket, and where its buttons sit
export const SHIRT_INK = 'M -6.5,206 V 336 M 6.5,206 V 336 M 18,231 L 43,230 L 42,252 L 31,259 L 19,253 Z'
export const SHIRT_BUTTONS = [228, 251, 274, 297, 320]
// The strip of a print that a sleeve needs, so it can move with the arm cheaply.
// A knit gets one cable down the middle, with a gap at the elbow.
export const SLEEVE_PRINTS = Object.fromEntries(Object.entries(PRINTS).filter(([k]) => !SLEEVES[k]).map(([k, [d]]) => {
  if (k === 'knit') d = KNIT_DOTS + [211, 227, 268, 285].map((y) => `M -2,${y + 2} l 4,-4 M 0,${y + 4} l 4,-4 `).join('')
  return [k, d.split(/(?=M )/).filter((s) => s.includes('H') || Math.abs(parseFloat(s.slice(2))) < 24).join('')]
}))
export const NOSES = {
  hook: 'M 2,97 C 5,104 12,109 11,115 C 10,120 6,122 2,121',
  straight: 'M 5,100 L 0,118 C 0,120 3,120 7,120',
  round: 'M -6,113 C -9,117 -6,121 -2,119 C 1,122 5,122 8,119 C 12,120 14,116 11,112',
  small: 'M 3,110 C 5,113 9,116 7,119 C 6,121 3,121 0,120',
}
