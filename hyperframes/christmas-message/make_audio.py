"""Christmas bed: music-box "We Wish You a Merry Christmas" (traditional, public
domain) plus sleigh bells, synthesised here and ducked under the narration.
usage: make_audio.py out.wav line1.wav ... line5.wav"""
import sys, wave
import numpy as np
SR, TOTAL, BEAT = 44100, 39.0, 0.4
STARTS = [0.6, 8.61, 14.82, 22.25, 29.67]
rng = np.random.default_rng(24)
bed = np.zeros(int(SR * (TOTAL + 3)))
hz = lambda n: 440 * 2 ** ((n - 69) / 12)

def add(sig, t):
    i = int(t * SR); bed[i:i + len(sig)] += sig[:len(bed) - i]

def bell(note, vol, dur=1.6):
    t = np.arange(int(SR * dur)) / SR; f = hz(note)
    return vol * (1 - np.exp(-t * 900)) * (np.sin(2*np.pi*f*t)*np.exp(-t*3.2) + .28*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*9) + .1*np.sin(2*np.pi*9.2*f*t)*np.exp(-t*22))

def sleigh(vol):
    t = np.arange(int(SR * .16)) / SR
    tones = sum(np.sin(2*np.pi*f*t + p) for f, p in zip(rng.uniform(5200, 10500, 14), rng.uniform(0, 6.28, 14))) / 14
    return vol * (tones + .15 * rng.standard_normal(len(t))) * np.exp(-t * 26)

D,E,Fs,G,A,B,C,D5 = 74,76,78,79,81,83,84,86
verse = [(D,1),(G,1),(G,.5),(A,.5),(G,.5),(Fs,.5),(E,1),(E,1),(E,1),(A,1),(A,.5),(B,.5),(A,.5),(G,.5),(Fs,1),(D,1),(D,1),
         (B,1),(B,.5),(C,.5),(B,.5),(A,.5),(G,1),(E,1),(D,.5),(D,.5),(E,1),(A,1),(Fs,1),(G,2)]
refrain = [(D,1),(G,1),(G,1),(G,1),(Fs,2),(Fs,1),(G,1),(Fs,1),(E,1),(D,2),(A,1),(B,1),(A,1),(G,1),(D5,1),(D,1),(D,.5),(D,.5),(E,1),(A,1),(Fs,1),(G,2)]
GM,CM,AM,DM,BM,EM = (55,71,74),(60,72,76),(57,73,76),(62,69,78),(59,71,75),(52,71,79)
vh, rh = [GM,CM,AM,DM,BM,EM,DM,GM], [GM,DM,EM,DM,GM,DM,DM,GM]
t = 0.0
for mel, har in [(verse, vh), (refrain, rh), (verse, vh), (verse, vh)]:
    assert sum(d for _, d in mel) == 24, sum(d for _, d in mel)
    u = t
    for n, d in mel:
        add(bell(n, .30), u); u += d * BEAT
    for bar, (lo, m1, m2) in enumerate(har):
        b = t + (1 + 3 * bar) * BEAT
        add(bell(lo, .22, 1.2), b)
        for k in (1, 2):
            if bar < 7 or k == 1:
                add(bell(m1 - 0, .07, .7), b + k * BEAT); add(bell(m2, .07, .7), b + k * BEAT)
    for q in range(24):
        add(sleigh(.20 if (q - 1) % 3 == 0 else .10), t + q * BEAT)
    t += 24 * BEAT
for i in range(8):  # closing shake under the last frame
    add(sleigh(.22 * (1 - i / 9)), 36.0 + i * .13)
bed = bed[:int(SR * TOTAL)]
bed[-int(SR * .8):] *= np.linspace(1, 0, int(SR * .8))
vo = np.zeros_like(bed)
for p, s in zip(sys.argv[2:], STARTS):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768
    assert w.getframerate() == SR and w.getnchannels() == 1
    vo[int(s * SR):int(s * SR) + len(x)] += x
# duck the bed whenever the narrator speaks, with a slow release
env = np.convolve(np.abs(vo), np.ones(SR // 5) / (SR // 5), 'same')
duck = 1 - .62 * np.clip(env / .02, 0, 1)
duck = np.convolve(duck, np.ones(SR // 4) / (SR // 4), 'same')
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > .01] ** 2))
bed *= .42 * rms(vo) / rms(bed)
mix = vo + bed * duck
mix = mix / np.abs(mix).max() * .9
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype('<i2').tobytes())
