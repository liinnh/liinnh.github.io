---
name: keys-transcription
description: Turn a filmed piano lesson or performance into songs on the site's unlisted Keys transcriptions page (sheet music, player, MIDI, video clip per part). Use when the site owner asks to transcribe a video or song, add a tune to /practice/keys-transcriptions, or fix the notes, rhythm or feel of one that's there.
---

# Keys transcriptions

The page is `/practice/keys-transcriptions`. Each song is one file in `src/data/tunes/`, and each part of a song has a
YouTube clip next to a score. The score is ABC text that draws the sheet music and drives the player and MIDI file, so
a note only has to be fixed in one place.

The site owner is a pianist and checks the work against the video, by eye and by ear. **What the hands press, seen in the video,
decides the notes. Sound decides timing and octaves.** The first song went wrong when this was done from sound alone.

Read `transcribing.md` before writing any score. `reviewing.md` is for the second pair of eyes. Each tool
prints how to use it when run with no arguments. Run the commands below from the repo root, where `scripts/` is short for
`.claude/skills/keys-transcription/scripts/` and `WORK` is a folder in your scratchpad.

## 1. Get the video

- Ask the site owner to upload the file. YouTube blocks downloads from the cloud, and its bot checks are not to be worked around.
  144p is enough.
- One folder per video, in the scratchpad. Never commit videos, audio or record previews: the repo is public.
- Get the YouTube ID from the site owner's link or the file name. The clips on the page need it.

```bash
bash scripts/setup.sh WORK && . WORK/venv/bin/activate
python scripts/hear.py prep VIDEO.mp4 WORK/v1        # audio, overview picture, tuning
python scripts/hear.py notes WORK/v1                 # slow, run in the background
python scripts/hear.py speech WORK/v1 MODEL 0 1000   # slow, run in the background; one call per 1000 s or so
```

`MODEL` is a faster-whisper model: a name such as `small`, which downloads from huggingface.co, or a folder. If that
host is blocked, ask the site owner to allow it. (Last time the model came from the npm packages
`@skillninja/shortmovie-telop-model-p0` to `-p3`: unpack with `npm pack --ignore-scripts`, join the `model.bin.part*`
files and check them against `model.sha256`.) Put the song names in the `HINT` environment variable. Speech is worth
the trouble: teachers name their chords. It garbles them ("B5" is B flat) and invents sung words.

## 2. Map the songs

From the speech and `overview.png`, list every song with its start and end, and every part covered: intro, verse,
pre-chorus, chorus, bridge, outro, riffs, horn or band lines. Skip nothing without saying so. If a video holds several
songs, tell the site owner what's in it.

## 3. Find the keys

```bash
python scripts/keys.py seed  WORK/v1/v.mp4 marks.json seed.png            # you mark a few keys by hand in one frame
python scripts/keys.py track WORK/v1/v.mp4 marks.json 640 700 a.pkl       # slower than real time: ~60 s per call
python scripts/keys.py look  WORK/v1/v.mp4 a.pkl out.png C3 G5 650.2 651  # then open out.png
```

- Mark a sharp frame with the hands away. Count octaves from the end of the keyboard, or from a note that's named and
  heard. **A wrong octave in the marks makes every label wrong.**
- In `seed.png`, every red box must sit on a black key, all the way across.
- Keys look the same an octave over, so tracking can slip when they leave the picture. The tool fixes what it can
  prove from the scenery behind the keys and lists the rest as "octave not confirmed". For those, mark a second frame
  inside the stretch and track again.
- Before relying on a stretch, compare one chord that's named, or one clear bass note, with the key under the finger.

Do this once for the whole video, before anyone starts writing.

## 4. Transcribe, then have it reviewed

For one song, do it yourself and use one reviewer. For several, the site owner asked for one agent per song and a separate
reviewer for each. Run two or three at a time: they share the CPU.

**Give each transcriber:** `transcribing.md`; the song, its time range and export name; the video folder, track file
and any stretches where the keys are lost; what you already know, "to verify, not trust"; its own copy of the repo
(with `node_modules` linked) and its own port. It edits only its tune file and `src/data/keys-transcriptions.ts`.
Ask for: the parts with bar counts, tempos and clip times; each voicing with the time it was seen; the measurements
behind the feel; and an honest list of what's uncertain or left out.

**Give each reviewer:** `reviewing.md` and `transcribing.md`; the same material; and three to six things to test in
this song, taken from the transcriber's own doubts. It never edits the score.

Send the findings back to the transcriber, who checks each one against the video before changing anything and says
where it disagrees. All 18 songs reviewed this way needed changes, so don't skip it. When a reviewer finds a new kind
of mistake, tell the agents still working. Then read the scores yourself before merging them.

## 5. Check against the record

Lessons are often played at another speed, and rushed. If there's a record, compare tempo, swing and chord lengths.
`https://itunes.apple.com/search?entity=song&term=...` gives a free 30-second `previewUrl` (the site owner has allowed the host).
Keep the tempo and rhythm of the clip, since the score sits next to it, unless the lesson version is plainly wrong for
the song. Tell the site owner about clear differences and let them choose.

## 6. Add it to the page

- Put the tune in a tab in `src/data/keys-transcriptions.ts`. Tabs go by the **genre of the record**, not of the piano
  part. Search for how reviewers describe the song. Ask the site owner about unclear ones.
- Then build and test. Run separate songs and devices at the same time:

```bash
npm run build && node scripts/check.cjs . TUNE_ID WORK/notes
npm run preview -- --port 4590 &   # stop it by its process id when done
node scripts/play.cjs http://localhost:4590/practice/keys-transcriptions/ TUNE_ID desktop WORK/shots
node scripts/play.cjs http://localhost:4590/practice/keys-transcriptions/ TUNE_ID phone WORK/shots
```

- **Look at every screenshot.** If a shared helper in `src/lib/` changed, test every tab, and use `check.cjs . all`
  before and after to see which songs changed. It doesn't see swing, rolls or tremolos, so listen for those.
- `npx astro check` stops to ask about installing something. Use the build instead.

## 7. Show the site owner, then go live

- `python scripts/preview.py . WORK/preview` makes a copy that works as a private artifact. Update the existing one,
  "Keys transcriptions · Practice", if you can find it. YouTube can't load there; say so.
- Say which notes or rhythms are guesses, and which parts you left out.
- **Nothing goes to `main` until the site owner says so.** A push to `main` deploys the site. The site owner wants the work squashed into
  one commit there.
- The practice pages stay unlisted: `noindex`, and no link from any other page or menu.

## What goes on the page

The site owner has removed all of these once. Don't bring them back:

- Notes that describe the video or repeat what the score shows. Keep a note only for feel, a tricky technique, or a
  guess ("The rhythm of bar 2 is a guess."). Most parts need none.
- Chord-spelling tables, descriptions under titles, and "transcribed from" lines.

Page text is short and plain, with curly apostrophes and no em dashes. No lyrics, not even a line.
