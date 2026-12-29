// The people in the action pictures. Each has a look (see InkPortrait.jsx for the choices);
// the same few people come back, so the pictures feel like one world.
const SKIN = { light: '#f6d2b5', fair: '#fbdcc4', warm: '#f3cba6', tan: '#e8b48c', brown: '#c98f64', deep: '#9a6548', amber: '#d9935f' };

export const CAST = {
  leo: { hair: 'quiff', top: 'plain', neck: 'crew', nose: 'small', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.warm, topColor: '#f5b700', bottomColor: '#3a4a7a', shoeColor: '#f6f3ee' },
  mia: { hair: 'bob', top: 'stripes', neck: 'crew', nose: 'small', lashes: true, hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.light, topColor: '#e8508a', patternColor: '#ffe3ee', bottomColor: '#3a4a7a', shoeColor: '#ffd45e' },
  sam: { hair: 'afro', top: 'plain', neck: 'crew', nose: 'round', hairColor: '#2a1a1c', shineColor: '#6b4038', skinColor: SKIN.deep, topColor: '#3fa66a', bottomColor: '#2b3560', shoeColor: '#f6f3ee' },
  ana: { hair: 'waves', top: 'plain', neck: 'scoop', lashes: true, earrings: true, hairColor: '#a8432a', shineColor: '#e08a62', skinColor: SKIN.fair, topColor: '#7d62c9', bottomColor: '#2f5f9e', shoeColor: '#f2736d' },
  raj: { hair: 'parted', beard: 'moustache', top: 'plain', neck: 'collar', nose: 'straight', hairColor: '#1d1a1f', shineColor: '#6d6470', skinColor: SKIN.amber, topColor: '#4a90e2', bottomColor: '#5a4a3a', shoeColor: '#6b3a2e' },
  kim: { hair: 'bun', glasses: true, top: 'plain', neck: 'cardigan', nose: 'small', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.warm, topColor: '#1f9a90', innerColor: '#fff6df', bottoms: 'skirt', bottomColor: '#262b63', shoeColor: '#e8584d' },
  max: { young: true, hair: 'curls', top: 'stripes', neck: 'crew', freckles: true, hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#4a90e2', patternColor: '#ffffff', bottoms: 'shorts', bottomColor: '#c98d55', shoeColor: '#e8584d' },
  zoe: { young: true, hair: 'layered', top: 'dots', neck: 'crew', lashes: true, hairColor: '#2b2233', shineColor: '#6d5a80', skinColor: SKIN.brown, topColor: '#f2736d', patternColor: '#ffffff', bottomColor: '#2f5f9e', shoeColor: '#f6f3ee' },
  ben: { hair: 'brushed', beard: 'full', boldBrows: true, top: 'plain', neck: 'crew', hairColor: '#4a2c22', shineColor: '#8c5a44', skinColor: SKIN.tan, topColor: '#e0625c', bottomColor: '#3a3f55', shoeColor: '#6b3a2e' },
  eva: { hair: 'long', top: 'plain', neck: 'crew', lashes: true, nose: 'small', hairColor: '#e0a13a', shineColor: '#ffd98a', skinColor: SKIN.light, topColor: '#2f78c4', bottomColor: '#7a2e3a', shoeColor: '#f6f3ee' },
  gran: { hair: 'bun', glasses: true, wrinkles: 'some', top: 'knit', neck: 'cardigan', hairColor: '#d9d4d8', shineColor: '#ffffff', skinColor: SKIN.fair, topColor: '#7d62c9', patternColor: '#e8e0ff', bottoms: 'skirt', bottomColor: '#5a4a7a', shoeColor: '#3a2a22' },
  pop: { hair: 'thinning', beard: 'moustache', glasses: true, wrinkles: 'many', boldBrows: true, top: 'plain', neck: 'cardigan', hairColor: '#f1eeec', shineColor: '#aaa5a8', browColor: '#d8d4d2', skinColor: SKIN.tan, topColor: '#a0694f', innerColor: '#a9cbf0', bottomColor: '#6b5a4a', shoeColor: '#3a2a22' },
};
