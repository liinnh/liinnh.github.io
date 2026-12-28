"""Everything that looks. Finds the keyboard in each frame and labels the keys, so you can see which ones are pressed.

keys.py seed  VIDEO MARKS.json OUT.png               fit your hand marks; every red box must sit on a black key
keys.py track VIDEO MARKS.json A B OUT.pkl           follow the keyboard from A to B seconds (about real time; background)
keys.py look  VIDEO TRACK.pkl OUT.png LO HI t1 t2 .. straight-on labelled keys at each time. LO/HI like C3 G5
keys.py raw   VIDEO TRACK.pkl OUT.png t1 t2 ..       enlarged frames with key names drawn on the keys

MARKS.json: one entry per marked frame. For 5 or more black keys spread across the picture, give the middle of the
end nearest the player, then the middle of the far end, in the video's own pixels:
  [{"time": 1400, "keys": {"Gb3": [[60, 62], [86, 50.5]], "Ab3": [[63.5, 68], [91, 56]]}}]
Add another marked frame wherever tracking gets lost or an octave can't be confirmed ("OCTAVE?" in the pictures).
"""
import json, pickle, sys
import cv2, numpy as np

N = "C Db D Eb E F Gb G Ab A Bb B".split()
WHITE = {0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6}
BLACK = {1: 0.93, 3: 2.07, 6: 3.91, 8: 5.0, 10: 6.09}
black = lambda p: p % 12 in BLACK
midi = lambda s: N.index(s[:-1]) + 12 * (int(s[-1]) + 1)


def kx(p):  # key centre, in white keys from the left edge of C4; y runs 0 (far end) .. 0.62 (black front) .. 1
    o, q = divmod(p - 60, 12)
    return 7 * o + (WHITE[q] + 0.5 if q in WHITE else BLACK[q])


W, YS, X0, X1, Y0, Y1 = 12, 60, -23, 29, -0.06, 0.95  # picture of an ideal keyboard to compare frames with
nx, ny = (X1 - X0) * W, round((Y1 - Y0) * YS)
C = np.array([[1 / W, 0, X0], [0, 1 / YS, Y0], [0, 0, 1.0]])
yy, xx = (np.arange(ny) + 0.5) / YS + Y0, (np.arange(nx) + 0.5) / W + X0
IDEAL = np.full((ny, nx), 255, np.float32)
for _p in range(21, 109):
    if black(_p): IDEAL[np.ix_(yy < 0.62, np.abs(xx - kx(_p)) < 0.30)] = 20
IDEAL[yy < 0] = 20
IDEAL[:, (xx < kx(21) - 0.5) | (xx > kx(108) + 0.5)] = 60
IDEAL = cv2.GaussianBlur(IDEAL, (5, 5), 1.2)
shift = lambda d: np.array([[1, 0, d], [0, 1, 0], [0, 0, 1.0]])
norm = lambda G: G / G[2, 2]
to = lambda pts, G: cv2.perspectiveTransform(np.float32(pts).reshape(-1, 1, 2), G)[:, 0]
sift, bf = cv2.SIFT_create(1200, contrastThreshold=0.012), cv2.BFMatcher()
cv2.setNumThreads(2)


class Video:
    warm = 0.2  # how orange counts as skin; seeds() raises it for warm light

    def __init__(s, path):
        s.cap = cv2.VideoCapture(path); s.fps = s.cap.get(cv2.CAP_PROP_FPS)
        s.w, s.h = (s.cap.get(c) for c in (cv2.CAP_PROP_FRAME_WIDTH, cv2.CAP_PROP_FRAME_HEIGHT))
        if not s.w: sys.exit(f"can't open {path}")
        s.K = 432 / s.h; s.size = (round(s.w * s.K), 432)  # all fits are in frames scaled to 432 px high

    def at(s, t):
        s.cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, f = s.cap.read()
        return f if ok else sys.exit(f"no frame at {t}")

    def prep(s, f):  # grey picture, and a mask that hides the hands
        F = cv2.resize(f, s.size, interpolation=cv2.INTER_CUBIC); b = F.astype(np.float32); r = b[..., 2]; mx = b.max(2)
        skin = (r - b[..., 0] > s.warm * mx) & (mx > 70) & (r > 1.05 * b[..., 1])
        return cv2.cvtColor(F, cv2.COLOR_BGR2GRAY), np.where(cv2.dilate(skin.astype(np.uint8), np.ones((7, 7))), 0, 255).astype(np.uint8)


def window(G, g):  # which stretch of keys is in the picture
    P = np.float32([[x, y] for x in range(X0, X1 + 1) for y in (0.05, 0.85)]); q = to(P, G).reshape(-1, 2, 2)
    z = (G[2, 0] * P[:, 0] + G[2, 1] * P[:, 1] + G[2, 2]).reshape(-1, 2)
    i = np.where(((q > -4) & (q < np.array(g.shape[::-1]) + 4)).all(2).any(1) & (z > 0).all(1))[0]
    return (i[0] * W, min(nx, (i[-1] + 1) * W)) if len(i) >= 6 else None


def score(g, m, G):  # 1 = perfect match with the ideal keyboard, under 0.55 = don't trust
    w = window(G, g)
    if w is None: return 0.0
    a, b = w; A = G @ C @ shift(a); fl = cv2.WARP_INVERSE_MAP
    I = cv2.warpPerspective(g, A, (b - a, ny), flags=cv2.INTER_LINEAR | fl).astype(np.float32); M = cv2.warpPerspective(m, A, (b - a, ny), flags=cv2.INTER_NEAREST | fl) > 0
    def fits(n, step, rows, need):
        for c in range(0, b - a - n * W + 1, step * W):
            q = M[:, c : c + n * W] & rows[:, None]
            if q.sum() > need * n * W * rows.sum():
                u = I[:, c : c + n * W][q]
                if u.std() > 4: yield np.corrcoef(u, IDEAL[:, a:b][:, c : c + n * W][q])[0, 1]
    s = list(fits(7, 4, yy > -1, 0.45)); worst = list(fits(4, 2, (yy > 0.08) & (yy < 0.62), 0.5))
    return float(np.median(s)) - (max(0, 0.35 - min(worst)) * 0.7 if worst else 0) if s else 0.0


def sane(G):
    c = to([[0, 0], [7, 0], [7, 0.9], [0, 0.9]], G); return cv2.isContourConvex(c) and 300 < cv2.contourArea(c, True) < 200000


def refine(g, m, G):
    s0, best = score(g, m, G), G
    for _ in range(2):
        w = window(best, g)
        if w is None: break
        D = C @ shift(w[0])
        try: _, A = cv2.findTransformECC(IDEAL[:, w[0] : w[1]], g.astype(np.float32), norm(best @ D).astype(np.float32), cv2.MOTION_HOMOGRAPHY, (3, 40, 1e-5), m, 5)
        except cv2.error: break
        H = norm(A.astype(float) @ np.linalg.inv(D))
        if not sane(H): break
        best = H
    s = score(g, m, best); return (best, s) if s >= s0 - 0.01 else (G, s0)


def margin(g, m, G, s):  # how much better than the same fit slid along by 1..6 white keys
    return s - max(score(g, m, G @ shift(d)) for d in range(-6, 7) if d)


def flow(g0, m0, g1, G):  # carry a fit to a nearby frame
    w = window(G, g0)
    if w is None: return None
    a, b = X0 + w[0] / W, X0 + w[1] / W; k = np.zeros_like(m0); cv2.fillConvexPoly(k, np.int32(np.clip(to([[a, -1.2], [b, -1.2], [b, 1.1], [a, 1.1]], G), -4000, 4000)), 255)
    p = cv2.goodFeaturesToTrack(g0, 250, 0.01, 5, mask=k & m0)
    if p is None or len(p) < 12: return None
    lk = dict(winSize=(25, 25), maxLevel=3); n, s, _ = cv2.calcOpticalFlowPyrLK(g0, g1, p, None, **lk); q, _, _ = cv2.calcOpticalFlowPyrLK(g1, g0, n, None, **lk)
    ok = (s.ravel() > 0) & (np.abs(q - p).reshape(-1, 2).max(1) < 1.2)
    if ok.sum() < 10: return None
    h, _ = cv2.findHomography(p[ok], n[ok], cv2.RANSAC, 2.5); return None if h is None or not sane(norm(h @ G)) else norm(h @ G)


def features(g, m):
    k, d = sift.detectAndCompute(g, m); return np.float32([x.pt for x in k]), d


def find_again(g, m, lib, t):  # after a cut or a swing away: match against frames already placed
    k, d = features(g, m); best = (None, 0.0)
    if d is None or len(d) < 15: return best
    near = sorted(range(len(lib)), key=lambda i: abs(lib[i][3] - t))[:8]
    for i in dict.fromkeys(near + list(range(0, len(lib), max(1, len(lib) // 10)))):
        kr, dr, Gr, _ = lib[i]
        if dr is None or len(dr) < 12: continue
        q = [a for a, b in bf.knnMatch(d, dr, k=2) if a.distance < 0.75 * b.distance]
        if len(q) < 12: continue
        h, l = cv2.findHomography(kr[[x.trainIdx for x in q]], k[[x.queryIdx for x in q]], cv2.USAC_MAGSAC, 4, maxIters=2000)
        if h is None or l.sum() < 12 or not sane(norm(h @ Gr)): continue
        G, s = refine(g, m, norm(h @ Gr))
        if s > best[1]: best = (G, s)
        if s > 0.8: break
    return best


def scenery(v, t, G):  # features on whatever is behind the keys, in key coordinates
    k, d = features(*v.prep(v.at(t)))
    if d is None or len(k) < 8: return None
    q = to(k, np.linalg.inv(G)); ok = (q[:, 1] < -0.12) & (q[:, 1] > -5) & (np.abs(q[:, 0]) < 60); return (q[ok, 0], d[ok]) if ok.sum() > 7 else None


def settle(v, fit, start):
    """Keys look the same an octave over, so a fit can come back shifted after the keys leave the picture. The panel
    behind them doesn't repeat: cut the track wherever it jumps, and line each piece up with the pieces already settled."""
    ks = sorted(fit); mid = lambda i: to([[v.size[0] / 2, 216]], np.linalg.inv(fit[i][0]))[0][0]; runs = [[ks[0]]]
    for a, b in zip(ks, ks[1:]):
        if b - a > v.fps * 0.35 or abs(mid(a) - mid(b)) > 3: runs.append([])
        runs[-1].append(b)
    pick = lambda R, n: [R[i] for i in sorted({round(x) for x in np.linspace(0, len(R) - 1, min(n, len(R)))})]
    done = [r for r in runs if set(r) & set(start)]
    if not done: print("no hand mark in this range: octaves not checked"); return set(ks)
    todo = [r for r in runs if r not in done]; see = {}; known = [i for r in done for i in pick(r, 1 + len(r) // 8)]; moved = True
    def look_at(i):
        if i not in see: see[i] = scenery(v, i / v.fps, fit[i][0])
        return see[i]
    def octave(i, j):  # None unless one answer clearly wins; in tests weaker rules were sometimes wrong
        A, B = look_at(i), look_at(j)
        if not A or not B: return None
        d = np.array([(B[0][x[0].trainIdx] - A[0][x[0].queryIdx]) / 7 for x in bf.knnMatch(A[1], B[1], k=2) if len(x) == 2 and x[0].distance < 0.7 * x[1].distance])
        n = [int((abs(d - k) < 0.15).sum()) for k in range(-3, 4)]; top = max(n); return n.index(top) - 3 if top >= 10 and top >= 3 * sorted(n)[-2] else None
    while moved:  # each settled piece can settle its neighbours
        moved = False
        for r in list(todo):
            mine = pick(r, 1 + len(r) // 8); V = [o for i in mine for j in sorted(known, key=lambda j: abs(j - i))[:8] if (o := octave(i, j)) is not None]
            if not V or len(set(V)) > 1: continue
            todo.remove(r); moved = True
            if V[0]:
                for i in r: fit[i] = (norm(fit[i][0] @ shift(-7 * V[0])), fit[i][1]); see.pop(i, None)
                print(f"moved {r[0] / v.fps:.1f}-{r[-1] / v.fps:.1f} s by {V[0]:+d} octave")
            known += mine
    if todo: print("octave not confirmed at (check by eye, or mark a frame there):", " ".join(f"{r[0] / v.fps:.1f}-{r[-1] / v.fps:.1f}" for r in todo))
    return {i for r in todo for i in r}


def seeds(v, marks):
    for e in json.load(open(marks)):
        ks = {midi(k): p for k, p in e["keys"].items()}
        src = [[kx(p), 0.60] for p in ks] + [[kx(p), 0.02] for p in ks]; dst = np.float32([q[0] for q in ks.values()] + [q[1] for q in ks.values()]) * v.K
        f, G0, best = v.at(e["time"]), norm(cv2.findHomography(np.float32(src), dst)[0]), None
        for warm in [v.warm] if v.warm > 0.2 else [0.2, 0.3, 0.4, 0.5]:
            v.warm = warm; g, m = v.prep(f); G, s = refine(g, m, G0)
            if best is None or s > best[1] + 0.05: best = (G, s, warm)
        G, s, v.warm = best; g, m = v.prep(f); print(f"seed {e['time']} s: fit {s:.2f}, margin {margin(g, m, G, s):.2f}" + ("" if s > 0.6 else "  POOR: check the marks and key names")); yield e["time"], G, s


def seed(video, marks, out):
    v = Video(video); im = []
    for t, G, _ in seeds(v, marks):
        z = 1080 / v.h; f = cv2.resize(v.at(t), None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC); D = np.diag([z / v.K, z / v.K, 1])
        for p in filter(black, range(21, 109)):
            x = kx(p); q = to([[x - 0.3, 0], [x + 0.3, 0], [x + 0.3, 0.62], [x - 0.3, 0.62]], D @ G); cv2.polylines(f, [np.int32(np.clip(q, -3000, 3000))], True, (0, 0, 255), 1)
            c = q.mean(0); cv2.putText(f, N[p % 12] + str(p // 12 - 1), (int(c[0]) - 14, int(c[1])), 0, 0.4, (0, 255, 255), 1, cv2.LINE_AA) if 0 < c[0] < f.shape[1] and 0 < c[1] < f.shape[0] else None
        im.append(f)
    cv2.imwrite(out, np.vstack(im))


def track(video, marks, a, b, out):
    v = Video(video); a, b = float(a), float(b); step = max(1, round(v.fps * 0.1)); S = list(seeds(v, marks)); fit = {}; lib = []
    for t, G, s in S: lib.append((*features(*v.prep(v.at(t))), G, t))
    def far(G):
        q = lambda H: to([[x, 0.4] for x in range(-14, 22, 3)], H); p = q(G); k = ((p > 0) & (p < v.size)).all(1)
        return min(np.abs(q(L[2])[k] - p[k]).max() if k.any() else 0 for L in lib) > 35
    frames = [i for i in range(int(a * v.fps), int(b * v.fps), step)]; start = {min(frames, key=lambda i: abs(i / v.fps - t)): (G, t) for t, G, _ in S if a - 0.1 < t < b + 0.1}
    def run(seq):  # walk through frames in one direction; keep the better of the fits found
        prev = None; lost = 0; block = {}
        for i in seq:
            if i not in block:
                block.clear(); lo = max(0, i if seq[-1] >= seq[0] else i - 40 * step); v.cap.set(cv2.CAP_PROP_POS_FRAMES, lo)
                for k in range(lo, lo + 40 * step + 1):
                    ok, f = v.cap.read()
                    if ok and (k - i) % step == 0: block[k] = v.prep(f)
                if i not in block: continue
            g, m = block[i]; t = i / v.fps; G, s = None, 0.0
            if prev is not None:
                H = flow(*prev[:2], g, prev[2])
                if H is not None: G, s = refine(g, m, H)
            if i in start:  # a hand mark always wins
                G, s = refine(g, m, start[i][0]); s = max(s, 0.56); fit[i] = (G, 9.0)
            if s < 0.55:
                G = None
                if i in fit: G, s = fit[i][0], min(1, fit[i][1])
                elif lost % (3 if lost < 20 else 10) == 0:
                    H, s2 = find_again(g, m, lib, t)
                    if s2 > 0.6 and margin(g, m, H, s2) > 0.1: G, s = H, s2
            lost = 0 if G is not None else lost + 1; prev = (g, m, G) if G is not None else None
            if G is None: continue
            if s > fit.get(i, (0, 0))[1]: fit[i] = (G, s)
            if s > 0.66 and len(lib) < 150 and far(G) and margin(g, m, G, s) > 0.08: lib.append((*features(g, m), G, t))
    first = min(start, key=lambda i: abs(i - np.mean(frames))) if start else frames[0]; at = frames.index(first)
    for seq in (frames[at:], frames[at::-1], frames, frames[::-1]):  # out from the seed, then both ways again to fill gaps
        if len(seq) > 1: run(seq); print(f"placed {len(fit)} of {len(frames)} frames", flush=True)
    unsure = settle(v, fit, start) if fit else set()
    pickle.dump([(i / v.fps, *((fit[i][0], min(1, fit[i][1])) if i in fit else (None, 0.0)), i in unsure) for i in frames], open(out, "wb")); gap = []
    for i in frames:
        if i in fit: continue
        if gap and i - gap[-1][1] <= 2 * step: gap[-1][1] = i
        else: gap.append([i, i])
    print(f"median fit {np.median([s for _, s in fit.values()]):.2f}; keys not found at:", " ".join(f"{x / v.fps:.0f}-{y / v.fps:.0f}" for x, y in gap if y - x > 10 * step) or "none") if fit else print("nothing placed: mark a frame inside this range")


def nearest(pk, t):
    r = min(pickle.load(open(pk, "rb")) if isinstance(pk, str) else pk, key=lambda r: abs(r[0] - t)); return r if abs(r[0] - t) < 0.3 else (t, None, 0.0, False)


def sheet(im, out):
    while len(im) % 2: im.append(np.zeros_like(im[0]))
    cv2.imwrite(out, np.vstack([np.hstack(im[i : i + 2]) for i in range(0, len(im), 2)]))


def look(video, pk, out, lo, hi, *ts):
    v = Video(video); T = pickle.load(open(pk, "rb")); lo, hi = midi(lo), midi(hi); x0 = np.floor(kx(lo)); n = int(np.ceil(kx(hi) - x0)); w = max(20, min(44, 760 // n)); H = 170; im = []
    A = np.array([[w, 0, -x0 * w], [0, H / 1.3, H * 0.03], [0, 0, 1.0]])
    for t in map(float, ts):
        tt, G, s, unsure = nearest(T, t); r = np.zeros((H, n * w, 3), np.uint8); lab = np.full((30, n * w, 3), 25, np.uint8)
        if G is not None:
            f = cv2.resize(v.at(tt), v.size, interpolation=cv2.INTER_CUBIC); r = cv2.warpPerspective(f, A @ np.linalg.inv(G), (n * w, H), flags=cv2.INTER_CUBIC)
        for p in range(lo, hi + 1):
            x = int((kx(p) - x0) * w); cv2.putText(lab, N[p % 12] + (str(p // 12 - 1) if p % 12 == 0 else ""), (x - 7, 11 if black(p) else 26), 0, 0.34, (0, 255, 255) if black(p) else (255, 255, 255), 1, cv2.LINE_AA)
        for i in range(n): cv2.line(r, (i * w, H // 2), (i * w, H), (255, 120, 0), 1)
        cv2.putText(r, f"{t:.2f}" + (" KEYS NOT FOUND" if G is None else " OCTAVE?" if unsure else ""), (3, 14), 0, 0.5, (0, 255, 0), 2, cv2.LINE_AA); im.append(np.vstack([r, lab, np.zeros((6, n * w, 3), np.uint8)]))
    sheet(im, out)


def raw(video, pk, out, *ts):
    v = Video(video); T = pickle.load(open(pk, "rb")); im = []; z = 864 / v.h
    for t in map(float, ts):
        tt, G, s, unsure = nearest(T, t); f = cv2.resize(v.at(tt), None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
        for p in range(21, 109) if G is not None else ():
            x, y = to([[kx(p), 0.5 if black(p) else 0.8]], np.diag([z / v.K, z / v.K, 1]) @ G)[0]
            if 0 < x < f.shape[1] and 0 < y < f.shape[0]: cv2.putText(f, N[p % 12] + (str(p // 12 - 1) if p % 12 in (0, 9) else ""), (int(x) - 7, int(y) + 4), 0, 0.38, (0, 255, 255) if black(p) else (200, 0, 200), 1, cv2.LINE_AA)
        cv2.putText(f, f"{t:.2f}" + (" KEYS NOT FOUND" if G is None else " OCTAVE?" if unsure else ""), (6, 20), 0, 0.6, (0, 255, 0), 2); im.append(f)
    sheet(im, out)


if __name__ == "__main__":
    F = dict(seed=seed, track=track, look=look, raw=raw)
    if len(sys.argv) < 5 or sys.argv[1] not in F: sys.exit(__doc__)
    F[sys.argv[1]](*sys.argv[2:])
