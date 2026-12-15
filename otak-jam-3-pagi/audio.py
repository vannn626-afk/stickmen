import numpy as np, soundfile as sf, json, os
from scipy import signal

SR = 44100
DUR = 64.8
N = int(DUR * SR)
rng = np.random.default_rng(7)

def T(n): return np.arange(n) / SR
def place(buf, x, at, g=1.0):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)
def midi(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- SFX ----------------
def whoosh(dur=.34, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000)
    k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.5
def thud(f0=75, dur=.35, g=1.0):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.6 * np.exp(-t * 28))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 850) * np.exp(-t * 38) * .55
    return x * g
def pop(f=620):
    n = int(.13 * SR); t = T(n); fr = f * (1 + 2.2 * t * 9)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 36)
def tick():
    n = int(.045 * SR); t = T(n)
    return hp(rng.standard_normal(n), 2800) * np.exp(-t * 180) * .7 + np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 140) * .4
def chime(f=1760, dur=.75):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .45) * .5, i * .055)
    return out
def record_scratch():
    n = int(.42 * SR); t = T(n)
    f = 340 + 480 * np.sin(2 * np.pi * 6 * t) * np.exp(-t * 2.5)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bp(rng.standard_normal(n), 1400, 5200) * .35
    return x * np.sin(np.pi * t / .42)
def boop(f=320, dur=.26):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 10) * .7
def cricket(dur=2.4):
    n = int(dur * SR); t = T(n)
    pulse = (np.sin(2 * np.pi * 4.2 * t) > .35).astype(float) * (0.5 + .5 * np.sin(2 * np.pi * 45 * t))
    return np.sin(2 * np.pi * 4300 * t) * pulse * .16
def pluck(f, dur=.45):
    n = int(dur * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .994
    return out

sfx = np.zeros(N)
# Whip transitions
for w in [4.0, 8.5, 13.8, 23.1, 28.0, 31.1, 36.6, 43.8, 57.1]:
    place(sfx, whoosh(.34), w - .2, .34)
# Shot 0: brain sparkle
place(sfx, sparkle_sfx(), .25, .38)
# Shot 1: clock ticks + eyes snap open
for k in range(5): place(sfx, tick(), 4.3 + k * .45, .45)
place(sfx, pop(540), 6.65, .6); place(sfx, sparkle_sfx(), 6.72, .45)
# Shot 2-4: NASA gears & 100% chime
place(sfx, chime(1318, .9), 10.1, .35)
place(sfx, sparkle_sfx(), 17.0, .35)
place(sfx, chime(1568, 1.0), 21.4, .42)
# Shot 6: exam paper slap on desk
place(sfx, whoosh(.28, False), 29.0, .32); place(sfx, thud(85, .28, .65), 29.35)
# Shot 7: smug sparkle
place(sfx, sparkle_sfx(), 32.7, .34)
# Shot 8: record scratch & crash when entering chaotic brain
place(sfx, record_scratch(), 39.75, .65); place(sfx, thud(62, .45, .75), 39.9)
# Shot 10: emergency BLANK button slam
place(sfx, thud(55, .45, .85), 54.95); place(sfx, boop(240, .35), 54.98, .75)
# Shot 11: awkward cricket + 3 pencil taps for C
place(sfx, cricket(3.2), 57.6, .55)
for k in range(3): place(sfx, pop(420 + k * 50), 59.9 + k * .95, .35)

# ---------------- Procedural Underscore ----------------
music = np.zeros(N)
BEAT = 60 / 108
plk_cache = {}
def pizz(m, dur=.45, g=1.0):
    k = (m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); t = T(len(x))
        x = bp(x, 180, 3500) * np.exp(-t * 6.5)
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g

# 0-39.8s: playful clever pizzicato underscore
prog = [(38, (62, 65, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 65, 69))]
t = 0.2; bar = 0
while t < 39.6:
    root, ch = prog[bar % 4]
    place(music, pizz(root, .5, .75), t, .8)
    place(music, pizz(root + 7, .5, .6), t + 2 * BEAT, .8)
    for bt in (1, 3):
        for m in ch: place(music, pizz(m - 12, .28, .22), t + bt * BEAT, .8)
    t += 4 * BEAT; bar += 1

# 43.8-57.0s: bouncy comedic dangdut/koplo-style kendang & bass groove
KBEAT = 60 / 138
tk = 43.8; step = 0
while tk < 56.9:
    if step % 4 == 0: place(music, thud(62, .22, .95), tk, .85)     # dung
    if step % 4 == 2: place(music, thud(155, .14, .75), tk, .85)    # tak
    if step % 4 == 3: place(music, thud(195, .10, .55), tk, .85)    # dut
    if step % 2 == 0:
        bm = [45, 48, 50, 52][(step // 4) % 4]
        place(music, pizz(bm, .25, .65), tk, .75)
    tk += KBEAT * .5; step += 1

music = lp(music, 5800)

# ---------------- Mix with VO ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
if vsr != SR: vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 85)
vo = vo / (np.max(np.abs(vo)) + 1e-9) * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]

venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .58 * vtrack
mix = VO * 1.0 + music * .24 * duck + sfx * .55
out = np.stack([mix, mix], 1)
fade = np.ones(N); fl = int(.45 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
pk = np.max(np.abs(out))
if pk > 0: out = out / pk * .89
sf.write('audio/mix.wav', out, SR)
print('audio/mix.wav written:', out.shape)
