// node check.cjs SITE_DIR TUNE_ID|all OUT_DIR      run after `npm run build` in SITE_DIR
// Checks each score: ABC warnings, bar lengths, both hands ending together, piano samples present.
// Writes OUT_DIR/<part>.json (notes with positions in beats) for `hear.py compare`. To prove an edit changed no
// music, run it on `all` before and after and diff the two folders.
const fs = require("fs"), path = require("path");
const [, , site, id, out] = process.argv;
if (!out) { console.log("node check.cjs SITE_DIR TUNE_ID|all OUT_DIR"); process.exit(1); }
const abcjs = require(path.resolve(site, "node_modules/abcjs"));
const page = fs.readFileSync(path.join(site, "dist/practice/keys-transcriptions/index.html"), "utf8");
const unescape = (s) => s.replace(/&#34;|&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;|&#60;/g, "<").replace(/&gt;|&#62;/g, ">").replace(/&#38;|&amp;/g, "&");
const parts = page.split(/<section class="part" id="/).slice(1)
  .map((s) => [s.slice(0, s.indexOf('"')), unescape((s.match(/data-abc="([^"]*)"/) || [])[1] || "")])
  .filter(([pid]) => id === "all" || pid.startsWith(id + "-"));
if (!parts.length) { console.log("no parts found for", id); process.exit(1); }
const N = "C Db D Eb E F Gb G Ab A Bb B".split(" ");
const samples = new Set(fs.readdirSync(path.join(site, "public/audio/piano/acoustic_grand_piano-mp3")));
fs.mkdirSync(out, { recursive: true });
let bad = 0;
const problem = (...m) => { bad++; console.log("  PROBLEM", ...m); };
for (const [pid, source] of parts) {
  const abc = source.replace(/<<(\S+) (\S+)>>/g, "$1$2"); // tremolos, as src/lib/ornaments.ts draws them
  const [tune] = abcjs.parseOnly(abc), hands = [];
  for (const line of tune.lines) (line.staff || []).forEach((staff, i) => staff.voices.forEach((voice) => {
    const h = (hands[i] ??= { bars: [], now: 0, times: 1 });
    for (const e of voice) {
      if (e.el_type === "note") {
        if (e.startTriplet) h.times = e.tripletMultiplier;
        h.now += e.duration * h.times * 4;
        if (e.endTriplet) h.times = 1;
      } else if (e.el_type === "bar") { if (h.now > 1e-6) h.bars.push(+h.now.toFixed(3)); h.now = 0; }
    }
  }));
  const [r, l] = [hands[0]?.bars ?? [], hands[1]?.bars ?? []];
  console.log(`${pid}: ${r.length} bars, beats per bar RH ${[...new Set(r)].join("/")} LH ${[...new Set(l)].join("/")}`);
  if (tune.warnings) problem(tune.warnings.map((w) => w.replace(/<[^>]*>/g, "")));
  if (r.length !== l.length) problem("bar count differs", r.length, l.length);
  r.forEach((x, i) => { if (x !== l[i]) problem("bar", i + 1, "RH", x, "LH", l[i]); });
  const last = (t) => t.setUpAudio({ chordsOff: true }).tracks.map((k) => k.filter((e) => e.cmd === "note").reduce((m, e) => Math.max(m, e.start + e.duration), 0));
  console.log("  hands end at", last(tune).map((x) => x.toFixed(2)).join(" / "), "whole notes (a gap that rests don't explain = use quietTempo in the left hand)");
  const [plain] = abcjs.parseOnly(abc.replace(/\[Q:[^\]]*\]/g, ""));
  const notes = plain.setUpAudio({ chordsOff: true }).tracks.flatMap((k, i) => k.filter((e) => e.cmd === "note").map((e) => ({ hand: i ? "LH" : "RH", beat: +(e.start * 4).toFixed(3), length: +(e.duration * 4).toFixed(3), pitch: e.pitch, name: N[e.pitch % 12] + (Math.floor(e.pitch / 12) - 1) })));
  fs.writeFileSync(path.join(out, pid + ".json"), JSON.stringify(notes));
  const missing = [...new Set(notes.map((n) => n.name))].filter((n) => !samples.has(n + ".mp3"));
  if (missing.length) problem("no piano sample for", missing.join(" "));
}
console.log(bad ? `${bad} PROBLEM(S)` : "OK");
