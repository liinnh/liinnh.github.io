# Transcribing a song

Look at two finished songs first: `src/data/tunes/probably-up.ts` (approved in detail by the site owner) and `cold.ts` (short).
Tools are in `scripts/`. "The player" is whoever is at the piano.

## Rules, from the site owner's corrections

1. **Read the pressed keys from the video first.** Look at every different voicing in a labelled view (`keys.py look`).
   Look just after the attack, and compare with the frames around it to see which finger moved.
2. **Repeated chords are full chords.** Off-beat repeats usually have all the notes. Only write fewer if you can see or
   hear fewer.
3. **Cover every part the player goes over**, not just the main groove.
4. **Start sections where the music does.** They're normally 4 or 8 bars; an odd count is a warning. Sections that run
   on from each other in one take belong in one part, with `[P:Verse]` labels.
5. **Find the pulse before writing any rhythm.** Bar lines come from where the chords change. If chords keep landing
   mid-bar, the pulse is wrong. A slow, free intro gets its own tempo; don't force it onto the song's.
6. **Test triplets against straight for every figure**, with measured onsets and `hear.py grid`. Shuffles, pickups and
   long-short pairs are often triplets. Leave straight what measures straight.
7. **Write ornaments as ornaments:** tremolo, trill, grace note, roll, glissando. Never as runs of sixteenths.
8. **Make it read like sheet music a person wrote:** two bars a line when busy, spelling that fits the key, each
   accidental once a bar, beams that show the beat, ties over bar lines.

## Mistakes reviewers kept finding

- **Overtones written as notes.** A soft octave or twelfth above a chord note shows up in the sound but has no finger
  on it. Every top and bottom note needs a finger you saw. The reverse happens too: a real note dropped as an overtone.
- **Low chord notes given to the wrong hand.** Write each note in the staff of the hand that plays it.
- **One bar copied over bars that differ.** Check each repeat.
- **A riff in the wrong place in the bar.** Place it from the downbeats around it, not from its own first note.
- **Chord lengths chosen to fill four bars.** When the player stops to talk, use the singing, another take or the record.
- **Tempo changes that are only drift.** One song usually has one tempo.
- **Too many parts.** Aim for 3 to 7 a song.

Use the cleanest take for the notes and the steadiest take for the rhythm. When the player stops to talk, close the gap so
the score stays in time. Never invent: write the likeliest reading and report it as a guess.

## Reading the evidence

- `OCTAVE?` or `KEYS NOT FOUND` in a picture means don't trust its labels. `keys.py raw` shows the whole frame with
  names on the keys; use it when the straightened view is smeared.
- `hear.py onsets` gives times you can measure from. Speech adds false notes around C4 to C5, and loud notes light up
  their neighbours and octaves: trust the strongest. `hear.py show` misses soft notes and adds overtones.
- Phone microphones lose most of what's below about 100 Hz, so a low bass note may only be heard an octave up. Trust the
  finger for the octave.
- `hear.py compare` scores are low even for correct parts when there's talking, singing or deep bass. Use it to find
  places to look again, never as proof.
- Out of the picture? Use another take. If there's none, go by sound and say so.

## Writing the file

One `Tune` per file; the types are in `src/data/tune.ts`. Add it to a tab in `src/data/keys-transcriptions.ts`.
`start` and `end` are whole seconds of a clip that shows that part being played. `notes` is optional and usually left
out: only feel, technique or a guess.

ABC in short: `C` is C4, `c` is C5, `C,` is C3. The unit is an eighth. `[V:RH]` and `[V:LH]` lines alternate with the
same number of bars. Accidentals last to the bar line. Chord names go in quotes before the note: `"Fm7"`.

| For | Write |
|---|---|
| The two-hand score | `piano(bpm, bars, feel, key)` from `src/lib/abc.ts`. The key defaults to B flat, so always pass it |
| Left hand mostly below F1 | fifth argument `"bass-8"`: sounds an octave below what's written. Never move notes up instead |
| Repeated eighth-note chords | `eighths(chord, n)` |
| Tempo change | `[Q:"In time" 1/4=95]` in the right hand and `quietTempo(95)` at the same spot in the left, or the hands drift |
| 12/8 | see `inTwelve` in `cold.ts` |
| Swung sixteenths | write them straight, pass the feel `"Swung 16ths"`, start `bars` with `swing16(late)`: 0.5 is straight, 0.67 triplet, use what you measured |
| Tremolo | `tremolo("G", "g")` for each beat, from `src/lib/ornaments.ts` |
| Rolled chord | `!arpeggio![...]`; `rollSpeed(gap)` at the start of `bars` changes the speed |
| Grace note | `{c}d` |
| Glissando | `!glissando(!e'3!glissando)!E` (plays the black keys if both ends are black) |
| Pedal through the whole score | start `bars` with `pedal` |
| Triplets | `(3abc`, or `(3:2:N` when it covers N notes |

The piano samples cover C1 to C7.

## Before handing over

Build, get `OK` from `check.cjs`, run `play.cjs` with a picture folder, and look at every picture. Don't touch git, `main`
or other songs. Stop your own server. Keep commands under a minute or in the background, since other agents share the
machine.
