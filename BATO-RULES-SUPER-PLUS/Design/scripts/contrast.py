#!/usr/bin/env python3
"""Small color helper: WCAG contrast, auto-fix, and tint/shade scales.

Usage:
  python contrast.py ratio  "#111827" "#FFFFFF"
  python contrast.py fix    "#7A8AA0" "#FFFFFF" [--target 4.5]
  python contrast.py scale  "#1F5FBF"
  python contrast.py matrix "#FFFFFF" "#14181F" "#1F5FBF" "#E0A100"

No third-party packages required.
"""
import colorsys
import sys


def parse_hex(value: str):
    v = value.strip().lstrip("#")
    if len(v) == 3:
        v = "".join(ch * 2 for ch in v)
    if len(v) != 6:
        raise ValueError(f"Bad hex color: {value!r}")
    return tuple(int(v[i:i + 2], 16) for i in (0, 2, 4))


def to_hex(rgb):
    return "#{:02X}{:02X}{:02X}".format(*[max(0, min(255, round(c))) for c in rgb])


def luminance(rgb):
    def chan(c):
        c = c / 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (chan(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def verdict(ratio):
    return {
        "AA normal text (4.5)": ratio >= 4.5,
        "AA large text / UI (3.0)": ratio >= 3.0,
        "AAA normal text (7.0)": ratio >= 7.0,
    }


def to_hls(rgb):
    r, g, b = (c / 255 for c in rgb)
    return colorsys.rgb_to_hls(r, g, b)


def from_hls(h, l, s):
    r, g, b = colorsys.hls_to_rgb(h, max(0, min(1, l)), max(0, min(1, s)))
    return (r * 255, g * 255, b * 255)


def fix(fg, bg, target=4.5):
    """Move the foreground's lightness (keeping hue and saturation) until it meets target."""
    if contrast(fg, bg) >= target:
        return fg
    h, l, s = to_hls(fg)
    bg_is_light = luminance(bg) > 0.5
    step = -0.005 if bg_is_light else 0.005
    for _ in range(400):
        l += step
        if not 0 <= l <= 1:
            break
        candidate = tuple(round(c) for c in from_hls(h, l, s))
        if contrast(candidate, bg) >= target:
            return candidate
    return (0, 0, 0) if bg_is_light else (255, 255, 255)


def scale(base):
    """Generate a 50..900 scale keeping the hue; lightness is spread, saturation eased at the ends."""
    h, _, s = to_hls(base)
    stops = {50: 0.96, 100: 0.92, 200: 0.84, 300: 0.74, 400: 0.62,
             500: 0.50, 600: 0.42, 700: 0.34, 800: 0.25, 900: 0.17}
    out = {}
    for name, light in stops.items():
        sat = s * (0.75 if name in (50, 100, 900) else 1.0)
        out[name] = tuple(round(c) for c in from_hls(h, light, sat))
    return out


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 1
    cmd = argv[1]
    if cmd == "ratio" and len(argv) >= 4:
        a, b = parse_hex(argv[2]), parse_hex(argv[3])
        r = contrast(a, b)
        print(f"{to_hex(a)} on {to_hex(b)} -> {r:.2f}:1")
        for label, ok in verdict(r).items():
            print(f"  {'PASS' if ok else 'fail'}  {label}")
        return 0
    if cmd == "fix" and len(argv) >= 4:
        target = 4.5
        if "--target" in argv:
            target = float(argv[argv.index("--target") + 1])
        fg, bg = parse_hex(argv[2]), parse_hex(argv[3])
        new = fix(fg, bg, target)
        print(f"{to_hex(fg)} ({contrast(fg, bg):.2f}:1) -> {to_hex(new)} ({contrast(new, bg):.2f}:1) on {to_hex(bg)}")
        return 0
    if cmd == "scale" and len(argv) >= 3:
        base = parse_hex(argv[2])
        for name, rgb in scale(base).items():
            print(f"{name}: {to_hex(rgb)}")
        return 0
    if cmd == "matrix" and len(argv) >= 4:
        colors = [parse_hex(c) for c in argv[2:]]
        print("fg \\ bg   " + "  ".join(to_hex(c) for c in colors))
        for fg in colors:
            row = []
            for bg in colors:
                row.append(f"{contrast(fg, bg):6.2f}" + ("*" if contrast(fg, bg) >= 4.5 else " "))
            print(to_hex(fg) + "   " + "  ".join(f"{x:>7}" for x in row))
        print("* = passes 4.5:1")
        return 0
    print(__doc__)
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
