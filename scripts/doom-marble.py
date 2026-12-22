# Generates public/doom/marble.webp: white marble with soft grey and gold veins.
# Run: python scripts/doom-marble.py public/doom/marble.webp
import sys
import numpy as np
from PIL import Image, ImageFilter
W, H = 1920, 1200

def noise(scale, seed):
    r = np.random.default_rng(seed)
    g = r.random((H // scale + 3, W // scale + 3)).astype(np.float32)
    im = Image.fromarray((g * 255).astype(np.uint8)).resize(((W // scale + 3) * scale, (H // scale + 3) * scale), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32)[:H, :W] / 255.0

def fbm(seed, base, octaves=5, gain=0.5):
    total, amp, s, norm = 0, 1.0, base, 0
    for o in range(octaves):
        total = total + noise(max(2, s), seed + o * 13) * amp
        norm += amp; amp *= gain; s //= 2
    return total / norm

y, x = np.mgrid[0:H, 0:W].astype(np.float32)

def vein(seed, ang, freq, warp, width):
    t = fbm(seed, 1000, 6, 0.42)
    c, s = np.cos(ang), np.sin(ang)
    u = (x * c + y * s) * freq + t * warp
    v = np.abs(np.sin(u))
    return np.clip(1 - v / width, 0, 1) ** 3

body = 0.955 + 0.04 * (fbm(5, 600) - 0.5)
img = np.stack([body * 0.99, body * 0.98, body * 0.96], -1)

g1 = vein(11, 0.7, 0.0022, 4.5, 0.06) * np.clip((fbm(12, 500) - 0.40) * 5, 0, 1)
g2 = vein(21, 1.0, 0.0045, 3.5, 0.035) * np.clip((fbm(22, 400) - 0.5) * 5, 0, 1)
grey = np.clip(g1 * 0.6 + g2 * 0.35, 0, 1)
halo = np.asarray(Image.fromarray((grey * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(10)), dtype=np.float32) / 255
img = img * (1 - (grey * 0.42 + halo * 0.10)[..., None])

gold = vein(31, 0.6, 0.0016, 5.0, 0.03) * np.clip((fbm(32, 600) - 0.30) * 5, 0, 1)
gold = np.maximum(gold, vein(41, 1.1, 0.0021, 4.0, 0.022) * np.clip((fbm(42, 500) - 0.42) * 5, 0, 1))
gold = np.clip(gold * 1.4, 0, 1)
glow = np.asarray(Image.fromarray((gold * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(4)), dtype=np.float32) / 255
goldc = np.array([0.78, 0.58, 0.22])
glint = 0.85 + 0.3 * noise(24, 99)[..., None]
img = img * (1 - glow[..., None] * 0.15)
img = img * (1 - gold[..., None]) + np.clip(goldc * glint, 0, 1) * gold[..., None]

out = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5))
out.save(sys.argv[1], "WEBP", quality=80, method=6)
