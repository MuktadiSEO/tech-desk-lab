#!/usr/bin/env python3
"""Synthesize the SFX bus for reel1 and mix with the voiceover."""
import numpy as np, subprocess, wave, math
SR = 48000
import sys,os
os.chdir(sys.argv[1]); exec(open("sfx.cfg").read().split("---")[0])
N = int(SR * DUR)
bus = np.zeros(N + SR, dtype=np.float64)
rng = np.random.default_rng(SEED)


def put(sig, t, g=1.0):
    i = int(t * SR)
    if i < 0:
        sig = sig[-i:]; i = 0
    bus[i:i + len(sig)] += sig[:max(0, len(bus) - i)] * g


def env_exp(n, tau):
    return np.exp(-np.arange(n) / (tau * SR))


def sine_sweep(f0, f1, dur, curve=1.0):
    n = int(dur * SR); x = np.linspace(0, 1, n) ** curve
    f = f0 * (f1 / f0) ** x
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def fade(sig, a=0.004, r=0.01):
    n = len(sig); ai = max(1, int(a * SR)); ri = max(1, int(r * SR))
    e = np.ones(n); e[:ai] = np.linspace(0, 1, ai); e[-ri:] *= np.linspace(1, 0, ri)
    return sig * e


def svf_noise(dur, f0, f1, q=2.5, mode='bp', curve=1.0):
    """White noise through a state-variable filter with sweeping cutoff."""
    n = int(dur * SR); x = rng.standard_normal(n)
    out = np.empty(n); lp = bp = 0.0
    pos = np.linspace(0, 1, n) ** curve
    fc = f0 * (f1 / f0) ** pos
    fco = 2 * np.sin(np.pi * np.minimum(fc, SR / 6.5) / SR)
    for i in range(n):
        hp = x[i] - lp - bp / q
        bp += fco[i] * hp
        lp += fco[i] * bp
        out[i] = bp if mode == 'bp' else (lp if mode == 'lp' else hp)
    return out / (np.max(np.abs(out)) + 1e-9)


def bell_env(n, peak=0.6, sharp=2.0):
    x = np.linspace(0, 1, n)
    e = np.where(x < peak, (x / peak) ** sharp, ((1 - x) / (1 - peak)) ** (sharp * 0.8))
    return e


# ---- sound makers ----
def boom(t, g=0.9):
    s = sine_sweep(95, 38, 1.1) * env_exp(int(1.1 * SR), 0.33)
    click = svf_noise(0.06, 900, 200, 1.2, 'lp') * env_exp(int(0.06 * SR), 0.012) * 0.5
    s[:len(click)] += click
    put(fade(s, 0.002, 0.2), t, g)


def thud(t, g=0.5, f=120):
    n = int(0.32 * SR)
    s = sine_sweep(f, f * 0.45, 0.32) * env_exp(n, 0.07)
    put(fade(s, 0.002, 0.05), t, g)


def whoosh(tpeak, dur=0.7, f0=5000, f1=500, g=0.5, peak=0.55, q=1.8, curve=1.0):
    s = svf_noise(dur, f0, f1, q, 'bp', curve) * bell_env(int(dur * SR), peak)
    put(s, tpeak - dur * peak, g)


def riser(t0, dur=0.6, g=0.3):
    n = int(dur * SR)
    s = svf_noise(dur, 400, 6000, 3, 'bp') * np.linspace(0, 1, n) ** 2
    s += sine_sweep(220, 1400, dur) * np.linspace(0, 1, n) ** 2 * 0.25
    put(fade(s, 0.01, 0.02), t0, g)


def pop(t, f=620, g=0.42):
    n = int(0.11 * SR)
    s = sine_sweep(f * 0.7, f * 1.25, 0.11, 0.5) * env_exp(n, 0.028)
    put(fade(s, 0.001, 0.02), t, g)


def tap(t, g=0.2):
    s = svf_noise(0.05, 3800, 2600, 3, 'bp') * env_exp(int(0.05 * SR), 0.009)
    put(s, t, g)


def tick(t, f=2100, g=0.26):
    n = int(0.045 * SR)
    s = np.sin(2 * np.pi * f * np.arange(n) / SR) * env_exp(n, 0.011)
    put(fade(s, 0.0005, 0.01), t, g)


def ding(t, f=1568, g=0.3, tail=0.7):
    n = int(tail * SR); x = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * x) + 0.45 * np.sin(2 * np.pi * f * 2.01 * x) + 0.2 * np.sin(2 * np.pi * f * 3.02 * x)) * env_exp(n, tail / 4.5)
    put(fade(s, 0.001, 0.1), t, g)


def sparkle(t, dur=0.6, g=0.16, n_notes=9):
    for k in range(n_notes):
        f = rng.uniform(3800, 8500); tt = t + rng.uniform(0, dur)
        n = int(0.12 * SR); x = np.arange(n) / SR
        put(fade(np.sin(2 * np.pi * f * x) * env_exp(n, 0.03), 0.001, 0.02), tt, g * rng.uniform(0.5, 1))


def scribble(t, dur=0.42, g=0.2):
    n = int(dur * SR); x = np.arange(n) / SR
    s = svf_noise(dur, 2400, 3600, 2.2, 'bp') * (0.55 + 0.45 * np.sin(2 * np.pi * 27 * x)) * bell_env(n, 0.3, 1.2)
    put(s, t, g)


def click(t, g=0.3):
    n = int(0.03 * SR)
    s = (rng.standard_normal(n) * env_exp(n, 0.003)) * 0.6 + np.sin(2 * np.pi * 1500 * np.arange(n) / SR) * env_exp(n, 0.006)
    put(s, t, g)


def typing(t0, t1, g=0.16):
    t = t0
    while t < t1:
        n = int(0.028 * SR)
        s = svf_noise(0.028, rng.uniform(2200, 3400), 1800, 2.5, 'bp') * env_exp(n, 0.006)
        put(s, t, g * rng.uniform(0.7, 1))
        t += rng.uniform(0.075, 0.115)


def zipup(t, g=0.3):
    s = sine_sweep(350, 2800, 0.14, 0.7) * bell_env(int(0.14 * SR), 0.7, 1.5)
    put(s, t, g)
    whoosh(t + 0.1, 0.22, 1500, 7000, g * 0.8, 0.7)


def flick(t, g=0.22):
    s = svf_noise(0.09, 6500, 2500, 1.5, 'hp') * env_exp(int(0.09 * SR), 0.018)
    put(s, t, g)
    thud(t + 0.02, 0.12, 180)


def breeze(t0, dur=1.4, g=0.16):
    n = int(dur * SR); x = np.arange(n) / SR
    s = svf_noise(dur, 1800, 3200, 0.9, 'bp') * bell_env(n, 0.45, 1.3) * (0.75 + 0.25 * np.sin(2 * np.pi * 2.3 * x))
    put(s, t0, g)


def swirl(tpeak, g=0.42):
    dur = 0.62; n = int(dur * SR); x = np.arange(n) / SR
    s = svf_noise(dur, 700, 4200, 2.2, 'bp') * bell_env(n, 0.5) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * x))
    put(s, tpeak - dur * 0.5, g)
    put(sine_sweep(180, 520, dur) * bell_env(n, 0.5) * 0.3, tpeak - dur * 0.5, g)


def bloop(tpeak, g=0.36):
    dur = 0.5; n = int(dur * SR)
    s = sine_sweep(180, 950, dur, 0.8) * bell_env(n, 0.6, 1.6)
    put(s, tpeak - dur * 0.6, g)
    whoosh(tpeak, 0.5, 900, 4500, g * 0.9, 0.6)


def stamp(t, g=0.7):
    thud(t, g, 150)
    s = svf_noise(0.12, 2500, 400, 1.2, 'lp') * env_exp(int(0.12 * SR), 0.02)
    put(s, t, g * 0.6)


def party(t, g=0.4):
    s = svf_noise(0.18, 5000, 1200, 1.0, 'bp') * env_exp(int(0.18 * SR), 0.03)
    put(s, t, g)
    for f in (1047, 1319, 1568):
        ding(t + 0.02, f, 0.14, 0.9)
    sparkle(t + 0.05, 0.9, 0.14, 14)



exec(open("sfx.cfg").read().split("---")[1])
sfx = bus[:N]
sfx = np.tanh(sfx * 1.1) / 1.1

# ---- voice ----
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'vo_raw.wav', '-ar', str(SR), '-ac', '1', '-f', 'f64le', 'vo.raw'], check=True)
vo = np.fromfile('vo.raw', dtype=np.float64)
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
vo = vo / (np.max(np.abs(vo)) + 1e-9) * 0.9
# sidechain duck: sfx down while the voice is speaking
win = int(0.05 * SR)
envv = np.sqrt(np.convolve(vo ** 2, np.ones(win) / win, mode='same'))
envv = np.convolve(envv, np.ones(int(0.12 * SR)) / int(0.12 * SR), mode='same')
duck = 1 - 0.5 * np.clip(envv / 0.08, 0, 1)
mix = vo + sfx * duck * 0.62
mix = mix / max(1.0, np.max(np.abs(mix)) / 0.97)
st = np.stack([mix, mix], axis=1)
with wave.open('mix_pre.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
with wave.open('sfx_only.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(sfx, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix_pre.wav', '-af', 'loudnorm=I=-15:TP=-1.2:LRA=9', '-ar', '48000', 'mix.wav'], check=True)
print('voice rms', float(np.sqrt(np.mean(vo ** 2))), 'sfx peak', float(np.max(np.abs(sfx))), 'sfx rms', float(np.sqrt(np.mean(sfx ** 2))))
