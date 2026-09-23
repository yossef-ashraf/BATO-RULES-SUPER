#!/usr/bin/env node
/**
 * Small color helper: WCAG contrast, auto-fix, and tint/shade scales.
 * Node.js (ESM) zero-dependency implementation.
 *
 * Usage:
 *   node contrast.mjs ratio  "#111827" "#FFFFFF"
 *   node contrast.mjs fix    "#7A8AA0" "#FFFFFF" [--target 4.5]
 *   node contrast.mjs scale  "#1F5FBF"
 *   node contrast.mjs matrix "#FFFFFF" "#14181F" "#1F5FBF" "#E0A100"
 */

function parseHex(value) {
  let v = value.trim().replace(/^#/, '');
  if (v.length === 3) {
    v = v.split('').map(ch => ch + ch).join('');
  }
  if (v.length !== 6) {
    throw new Error(`Bad hex color: ${value}`);
  }
  return [
    parseInt(v.substring(0, 2), 16),
    parseInt(v.substring(2, 4), 16),
    parseInt(v.substring(4, 6), 16)
  ];
}

function toHex(rgb) {
  return '#' + rgb.map(c => {
    const clamped = Math.max(0, Math.min(255, Math.round(c)));
    return clamped.toString(16).padStart(2, '0').toUpperCase();
  }).join('');
}

function luminance(rgb) {
  const chan = c => {
    const sc = c / 255;
    return sc <= 0.03928 ? sc / 12.92 : Math.pow((sc + 0.055) / 1.055, 2.4);
  };
  const [r, g, b] = rgb.map(chan);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function verdict(ratio) {
  return {
    'AA normal text (4.5)': ratio >= 4.5,
    'AA large text / UI (3.0)': ratio >= 3.0,
    'AAA normal text (7.0)': ratio >= 7.0
  };
}

function rgbToHls(rgb) {
  const r = rgb[0] / 255;
  const g = rgb[1] / 255;
  const b = rgb[2] / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [h, l, s];
}

function hlsToRgb(h, l, s) {
  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [r * 255, g * 255, b * 255];
}

function fix(fg, bg, target = 4.5) {
  if (contrast(fg, bg) >= target) return fg;
  let [h, l, s] = rgbToHls(fg);
  const bgIsLight = luminance(bg) > 0.5;
  const step = bgIsLight ? -0.005 : 0.005;

  for (let i = 0; i < 400; i++) {
    l += step;
    if (l < 0 || l > 1) break;
    const candidate = hlsToRgb(h, l, s).map(Math.round);
    if (contrast(candidate, bg) >= target) {
      return candidate;
    }
  }
  return bgIsLight ? [0, 0, 0] : [255, 255, 255];
}

function scale(base) {
  const [h, _, s] = rgbToHls(base);
  const stops = {
    50: 0.96, 100: 0.92, 200: 0.84, 300: 0.74, 400: 0.62,
    500: 0.50, 600: 0.42, 700: 0.34, 800: 0.25, 900: 0.17
  };
  const out = {};
  for (const [name, light] of Object.entries(stops)) {
    const sat = s * (['50', '100', '900'].includes(name) ? 0.75 : 1.0);
    out[name] = hlsToRgb(h, light, sat).map(Math.round);
  }
  return out;
}

const argv = process.argv.slice(2);
if (argv.length < 1) {
  console.log(`Usage:
  node contrast.mjs ratio  "#111827" "#FFFFFF"
  node contrast.mjs fix    "#7A8AA0" "#FFFFFF" [--target 4.5]
  node contrast.mjs scale  "#1F5FBF"
  node contrast.mjs matrix "#FFFFFF" "#14181F" "#1F5FBF" "#E0A100"`);
  process.exit(1);
}

const cmd = argv[0];
if (cmd === 'ratio' && argv.length >= 3) {
  const a = parseHex(argv[1]);
  const b = parseHex(argv[2]);
  const r = contrast(a, b);
  console.log(`${toHex(a)} on ${toHex(b)} -> ${r.toFixed(2)}:1`);
  for (const [label, ok] of Object.entries(verdict(r))) {
    console.log(`  ${ok ? 'PASS' : 'fail'}  ${label}`);
  }
  process.exit(0);
}

if (cmd === 'fix' && argv.length >= 3) {
  let target = 4.5;
  const targetIdx = argv.indexOf('--target');
  if (targetIdx !== -1 && argv[targetIdx + 1]) {
    target = parseFloat(argv[targetIdx + 1]);
  }
  const fg = parseHex(argv[1]);
  const bg = parseHex(argv[2]);
  const next = fix(fg, bg, target);
  console.log(`${toHex(fg)} (${contrast(fg, bg).toFixed(2)}:1) -> ${toHex(next)} (${contrast(next, bg).toFixed(2)}:1) on ${toHex(bg)}`);
  process.exit(0);
}

if (cmd === 'scale' && argv.length >= 2) {
  const base = parseHex(argv[1]);
  const sc = scale(base);
  for (const [name, rgb] of Object.entries(sc)) {
    console.log(`${name}: ${toHex(rgb)}`);
  }
  process.exit(0);
}

if (cmd === 'matrix' && argv.length >= 3) {
  const colors = argv.slice(1).map(parseHex);
  console.log('fg \\ bg   ' + colors.map(toHex).join('  '));
  for (const fg of colors) {
    const row = colors.map(bg => {
      const c = contrast(fg, bg);
      return `${c.toFixed(2).padStart(6)}${c >= 4.5 ? '*' : ' '}`;
    });
    console.log(`${toHex(fg)}   ${row.join('  ')}`);
  }
  console.log('* = passes 4.5:1');
  process.exit(0);
}

console.error('Invalid arguments.');
process.exit(1);
