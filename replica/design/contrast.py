#!/usr/bin/env python3
"""
WCAG AA contrast checker for My Media Studio design tokens.
Usage: python3 contrast.py replica/design/tokens.json
Exits 1 if any pair fails its minimum ratio.
"""
import json, sys, math

def linearize(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def luminance(hex_color):
    h = hex_color.lstrip('#')
    r, g, b = int(h[0:2],16), int(h[2:4],16), int(h[4:6],16)
    return 0.2126*linearize(r) + 0.7152*linearize(g) + 0.0722*linearize(b)

def contrast(c1, c2):
    l1, l2 = luminance(c1), luminance(c2)
    lighter, darker = max(l1,l2), min(l1,l2)
    return (lighter + 0.05) / (darker + 0.05)

def grade(ratio, minimum):
    if ratio >= minimum:
        return "PASS"
    return "FAIL"

tokens = json.load(open(sys.argv[1]))
pairs = tokens.get("pairs", [])
failures = 0

print(f"\n{'Role':<30} {'Ratio':>7}  {'Min':>5}  {'Result'}")
print("-" * 60)

for p in pairs:
    r = contrast(p["text"], p["bg"])
    result = grade(r, p["min"])
    if result == "FAIL":
        failures += 1
    flag = " ✗" if result == "FAIL" else ""
    print(f"{p['role']:<30} {r:>7.2f}  {p['min']:>5.1f}  {result}{flag}")

print("-" * 60)
if failures == 0:
    print(f"\n✓ All {len(pairs)} pairs pass WCAG AA.\n")
else:
    print(f"\n✗ {failures} of {len(pairs)} pairs FAIL. Fix tokens before building.\n")
    sys.exit(1)
