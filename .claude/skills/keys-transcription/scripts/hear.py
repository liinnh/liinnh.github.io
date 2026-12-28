"""Everything that listens. Run inside the venv from SKILL.md. DIR is one folder per video.

hear.py prep VIDEO DIR              video link, a22.wav, a16.wav, overview.png, tuning estimate
hear.py notes DIR [A B]             machine note detection -> DIR/notes.tsv (slow: run in the background)
hear.py show DIR A B [MINAMP]       print detected notes, grouped by onset
hear.py speech DIR MODEL A B        what's said, with times -> DIR/speech-A.txt (slow: run in the background)
hear.py onsets DIR A B [LO HI]      measured note starts, up to 60 s. LO/HI are MIDI numbers
hear.py grid BEATS START END t t .. where onsets fall in one bar: straight or triplet?
hear.py compare DIR NOTES.json BEATS PICKUP t0 t1 ..   score against the recording
                                    NOTES.json comes from check.cjs; tN = measured start of bar N+1; x skips a bar
"""
import json, os, subprocess, sys
import numpy as np

N = "C Db D Eb E F Gb G Ab A Bb B".split()
SR = 22050
name = lambda p: f"{N[p % 12]}{p // 12 - 1}"
cents = lambda d: float(open(f"{d}/tuning.txt").read()) if os.path.exists(f"{d}/tuning.txt") else 0.0


def load(d, a, b):
    import soundfile as sf
    return sf.read(f"{d}/a22.wav", start=int(max(0, a) * SR), stop=int(b * SR))[0]


def prep(video, d):
    import librosa
    os.makedirs(d, exist_ok=True)
    v = f"{d}/v.mp4"
    if not os.path.exists(v): os.symlink(os.path.abspath(video), v)
    ff = ["ffmpeg", "-v", "error", "-y", "-i", v]
    for rate, out in ((SR, "a22"), (16000, "a16")): subprocess.run(ff + ["-vn", "-ac", "1", "-ar", str(rate), f"{d}/{out}.wav"], check=True)
    subprocess.run(ff + ["-vf", "fps=1/30,scale=240:-1,drawtext=text='%{pts\\:hms}':fontsize=16:fontcolor=yellow:box=1:boxcolor=black:x=2:y=2,tile=8x12", "-frames:v", "1", f"{d}/overview.png"], check=True)
    y = load(d, 0, 1e6); c = 100 * librosa.estimate_tuning(y=y[len(y) // 4 : len(y) // 4 + 180 * SR], sr=SR)
    open(f"{d}/tuning.txt", "w").write(f"{c:.0f}")
    print(f"{len(y) / SR:.0f} s; piano is about {c:+.0f} cents from A440 (edit {d}/tuning.txt if that's wrong; the other commands use it)")


def notes(d, a=0, b=None):
    import soundfile as sf
    from basic_pitch import FilenameSuffix, build_icassp_2022_model_path
    from basic_pitch.inference import predict
    model = build_icassp_2022_model_path(FilenameSuffix.onnx)
    end = sf.info(f"{d}/a22.wav").duration
    a, b = float(a), min(end, float(b or end)); rows = []
    while a < b:
        z = min(b, a + 230); tmp = f"{d}/chunk-{a:.0f}.wav"; sf.write(tmp, load(d, a, z), SR)
        ev = predict(tmp, model, onset_threshold=0.5, frame_threshold=0.3, minimum_note_length=80, minimum_frequency=27.5, maximum_frequency=4200)[2]
        rows += [(a + e[0], a + e[1], int(e[2]), float(e[3])) for e in ev]; print(f"{z:.0f} s: {len(rows)} notes", flush=True); a = z
    with open(f"{d}/notes.tsv", "a") as f: f.writelines("%.3f\t%.3f\t%d\t%.2f\n" % r for r in sorted(rows))


def show(d, a, b, amp=0.3):
    a, b, amp = float(a), float(b), float(amp); g = []
    for s, e, p, v in sorted({tuple(map(float, l.split())) for l in open(f"{d}/notes.tsv")}):
        if a <= s < b and v >= amp:
            if g and s - g[-1][0][0] < 0.06: g[-1].append((s, e, int(p), v))
            else: g.append([(s, e, int(p), v)])
    for c in g: print(f"{c[0][0]:7.2f} " + " ".join(f"{name(p)}({v * 100:.0f},{e - s:.2f}s)" for s, e, p, v in sorted(c, key=lambda n: n[2])))


def speech(d, model, a, b):
    import soundfile as sf
    from faster_whisper import WhisperModel
    a, b = float(a), float(b); y = sf.read(f"{d}/a16.wav", start=int(a * 16000), stop=int(b * 16000), dtype="float32")[0]
    hint = os.environ.get("HINT", "Piano tutorial. Chords: B flat major 9, E flat 7 sharp 9.")  # name the songs here
    seg, _ = WhisperModel(model, device="cpu", compute_type="int8", cpu_threads=2).transcribe(y, language="en", beam_size=1, condition_on_previous_text=False, no_repeat_ngram_size=4, initial_prompt=hint)
    with open(f"{d}/speech-{a:.0f}.txt", "w") as f:
        for s in seg: t = a + s.start; f.write(f"{int(t // 60)}:{t % 60:04.1f} ({t:.0f}s) {s.text.strip()}\n"); f.flush()


def onsets(d, a, b, lo=33, hi=86):
    from scipy.signal import butter, find_peaks, hilbert, sosfiltfilt
    a, b = float(a), float(b); a0 = max(0, a - 0.3); y = load(d, a0, b + 0.3); ev = []; g = []; dt = 110 / SR; w = int(0.08 / dt)
    if b - a > 60: sys.exit("keep it under 60 s per call")
    for p in range(int(lo), int(hi) + 1):
        f = 440 * 2 ** ((p - 69 + cents(d) / 100) / 12); k = int(0.03 * SR)
        e = np.abs(hilbert(sosfiltfilt(butter(2, [f * 0.972, f * 1.029], "band", fs=SR, output="sos"), y)))
        e = 20 * np.log10(np.convolve(e, np.ones(k) / k, "same") + 1e-5)[::110]; r = e[w:] - e[:-w]
        ev += [(a0 + (i + w / 2) * dt, p, e[i + w], r[i]) for i in find_peaks(r, height=9, distance=int(0.12 / dt))[0] if e[i + w] > -32 and a <= a0 + (i + w / 2) * dt < b]
    for t, p, l, r in sorted(ev):
        if g and t - g[-1][0] < 0.06: g[-1][1].append((p, l, r))
        else: g.append((t, [(p, l, r)]))
    for t, ns in g: print(f"{t:.2f}", " ".join(f"{name(p)}({l:.0f} dB,+{r:.0f})" for p, l, r in sorted(ns)))


def grid(n, a, b, *ts):
    n, a, b = int(n), float(a), float(b); D = {"8ths": 2, "16ths": 4, "triplets": 3}; miss = {k: [] for k in D}
    print(f"beat {(b - a) / n:.3f} s = {60 * n / (b - a):.0f} bpm")
    for t in map(float, ts):
        x = (t - a) / (b - a) * n; out = []
        for k, d in D.items(): o = abs(x - round(x * d) / d); miss[k].append(o); out.append(f"{k} {round(x * d) / d + 1:.2f} (off {o:.2f})")
        print(f"  {t:.2f}  beat {x + 1:.2f}  " + "  ".join(out))
    for k, d in D.items(): print(f"  {k}: {np.mean(miss[k]) * 4 * d:.2f} x chance (lower fits better)")


def compare(d, js, beats, pickup, *bars):
    import librosa
    beats, pickup = float(beats), float(pickup); B = [None if x == "x" else float(x) for x in bars]; k = [b for b in B if b is not None]
    lo = max(0, min(k) - 1); y = load(d, lo, max(k) + 2); by = {}; miss = {}
    C = librosa.amplitude_to_db(np.abs(librosa.cqt(y, sr=SR, hop_length=256, fmin=librosa.midi_to_hz(24), n_bins=84, filter_scale=0.7, tuning=cents(d) / 100)), ref=np.max); T = np.arange(C.shape[1]) * 256 / SR + lo
    for n in json.load(open(js)):
        b = (n["beat"] - pickup) / beats + 1e-4; j = int(np.floor(b)); p = n["pitch"] - 24
        if j < 0 or j + 1 >= len(B) or B[j] is None or B[j + 1] is None or not 1 <= p < 82: continue
        t = B[j] + (b - j) * (B[j + 1] - B[j]); w = C[:, (T > t - 0.06) & (T < t + 0.22)].max(1); ok = w[p] >= max(w[p - 1], w[p + 1]) - 1 and w[p] > -38
        if p < 12: ok = ok or (w[p + 12] > -30 and w[p + 12] >= max(w[p + 11], w[p + 13]))  # phone mics lose the lowest notes, not their octave
        by.setdefault(n["hand"], []).append(ok)
        if not ok: miss.setdefault(f"{n['hand']} bar {j + 1} beat {(b - j) * beats + 1:.2f}", []).append(n["name"])
    print({s: f"{sum(v)}/{len(v)} heard" for s, v in by.items()}, "('not heard' means look again, not wrong)")
    for m, v in miss.items(): print("  not heard", m, " ".join(v))


if __name__ == "__main__":
    F = dict(prep=prep, notes=notes, show=show, speech=speech, onsets=onsets, grid=grid, compare=compare)
    if len(sys.argv) < 3 or sys.argv[1] not in F: sys.exit(__doc__)
    F[sys.argv[1]](*sys.argv[2:])
