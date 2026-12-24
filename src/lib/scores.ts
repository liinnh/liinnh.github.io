// The sheet music and players on the tune cards.
import abcjs from "abcjs";
import "abcjs/abcjs-audio.css";
import { addPlaying, drawTremolos, toDisplay } from "./ornaments";

const players: any[] = [];

/** Pause whatever is playing. */
export const pauseScores = () => players.forEach((p) => p.isStarted && p.pause());

/** Draw the scores inside `root` and set up their players, once. The staves are laid
 *  out by measuring text, so `root` has to be on screen, not hidden. */
export function drawScores(root: ParentNode) {
  root.querySelectorAll<HTMLElement>(".part:not([data-drawn])").forEach((card) => {
    card.dataset.drawn = "";
    drawScore(card);
  });
}

function drawScore(card: HTMLElement) {
  const paper = card.querySelector<HTMLElement>(".paper")!;
  const status = card.querySelector<HTMLElement>(".player-status")!;
  const midi = card.querySelector<HTMLAnchorElement>(".midi")!;
  const frame = card.querySelector<HTMLIFrameElement>("iframe")!;
  const source = paper.dataset.abc!;
  const { abc, spots } = toDisplay(source);

  card.querySelector(".replay")!.addEventListener("click", () => {
    const url = new URL(frame.src);
    url.searchParams.set("autoplay", "1");
    frame.src = url.href;
  });

  const [tune] = abcjs.renderAbc(paper, abc, {
    responsive: "resize",
    add_classes: true,
    staffwidth: 640,
    paddingleft: 0,
    paddingright: 3, // keeps the last bar line of a full row from being cut off
    paddingtop: 4,
    paddingbottom: 4,
    ariaLabel: "Sheet music",
  });

  drawTremolos(paper, tune, spots);
  addPlaying(tune, abc, spots);

  const clear = () =>
    paper.querySelectorAll(".playing").forEach((n) => n.classList.remove("playing"));

  const audio = { chordsOff: true, soundFontUrl: "/audio/piano/" };
  const file = abcjs.synth.getMidiFile(tune, { ...audio, midiOutputType: "binary" }) as unknown as BlobPart;
  midi.href = URL.createObjectURL(new Blob([file], { type: "audio/midi" }));
  midi.hidden = false;

  if (!abcjs.synth.supportsAudio()) {
    status.textContent = "This browser can't play the score. You can still download the MIDI.";
    return;
  }
  const control = new abcjs.synth.SynthController();
  players.push(control);
  control.load(
    card.querySelector<HTMLElement>(".player")!,
    {
      // one part at a time
      onStart: () => players.forEach((p) => p !== control && p.isStarted && p.pause()),
      onEvent: (ev: any) => {
        clear();
        ev?.elements?.flat().forEach((n: Element) => n.classList.add("playing"));
      },
      onFinished: clear,
    } as any,
    { displayLoop: true, displayRestart: true, displayPlay: true, displayProgress: true, displayWarp: true }
  );
  control.setTune(tune, false, audio as any).catch(() => {
    status.textContent = "The piano sounds didn't load. Reload the page to try again.";
  });
}
