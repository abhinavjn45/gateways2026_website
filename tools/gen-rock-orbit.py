"""Regenerate the `rock-orbit` keyframes for the asteroid stream.

    python3 tools/gen-rock-orbit.py

Prints the `@keyframes rock-orbit { ... }` block to paste into
`app/cosmic.module.css`. Edit the constants below and re-run rather than
hand-editing 13 keyframe stops of sampled trigonometry.

THE GEOMETRY, because getting it wrong is what made an earlier version read as
a flat DNA ribbon instead of a spiral: for a helix (x, A·sin t, A·cos t) seen
side-on, the screen position is (x, A·sin t) and the DEPTH is A·cos t. So a rock
is NEAREST where it crosses the centre line, not at the top or bottom of its
arc. `y` comes from sin; scale, opacity and colour temperature all come from
cos.

If you change AMP here, change the matching `translate` in the static `.rock`
base style too — that is the frozen pose used under `prefers-reduced-motion`,
and it has to describe the same curve.
"""
import math

STOPS = 12                  # samples around one turn; 12 is smooth under linear
AMP = 6.0                   # px, vertical swing
SCALE_NEAR, SCALE_FAR = 1.35, 0.50
OP_NEAR, OP_FAR = 1.00, 0.28
COOL = (0x7D, 0x8A, 0xA6)   # unlit, furthest
WARM = (0xF4, 0xE3, 0xC6)   # lit, nearest


def lerp_hex(t):
    return "#%02x%02x%02x" % tuple(
        round(COOL[i] + (WARM[i] - COOL[i]) * t) for i in range(3)
    )


print("@keyframes rock-orbit {")
for i in range(STOPS + 1):
    th = 2 * math.pi * i / STOPS
    k = (math.cos(th) + 1) / 2          # 1 nearest, 0 furthest
    print(f"  {100 * i / STOPS:.4f}% {{")
    print(f"    translate: 0 {-AMP * math.sin(th):.2f}px;")
    print(f"    scale: {SCALE_FAR + (SCALE_NEAR - SCALE_FAR) * k:.3f};")
    print(f"    opacity: {OP_FAR + (OP_NEAR - OP_FAR) * k:.2f};")
    print(f"    background: {lerp_hex(k)};")
    print("  }")
print("}")
