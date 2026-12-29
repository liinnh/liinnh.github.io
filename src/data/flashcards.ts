export interface Card {
  level: string;
  lesson: string;
  english: string;
  pinyin: string;
}

/** Split CSV text into rows. Quoted cells can hold commas, line breaks and "" for a quote. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const endRow = () => {
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
    row = [];
    cell = "";
  };
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char !== '"') cell += char;
      else if (text[i + 1] === '"') cell += text[++i];
      else quoted = false;
    } else if (char === '"' && !cell.trim()) {
      cell = "";
      quoted = true;
    } else if (char === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (char === "\n" || char === "\r") endRow();
    else cell += char;
  }
  endRow();
  return rows;
}

/** Read the cards out of a CSV. Throws a message for the page if the file won't work. */
export function readCards(text: string): { cards: Card[]; skipped: number } {
  // This is what tone marks turn into when a file isn't UTF-8
  if (text.includes("\uFFFD")) {
    throw new Error("The tone marks in that file are broken. Save it as CSV UTF-8 and try again.");
  }
  const [header = [], ...rows] = parseCsv(text.replace(/^\uFEFF/, ""));
  const column = (name: string) => header.findIndex((cell) => cell.toLowerCase() === name);
  const at = {
    level: column("level"),
    lesson: column("lesson"),
    english: column("english"),
    pinyin: column("pinyin"),
  };
  if (at.english < 0 || at.pinyin < 0) {
    throw new Error("That file needs an english column and a pinyin column.");
  }
  const all = rows.map((row) => ({
    level: row[at.level] ?? "",
    lesson: row[at.lesson] ?? "",
    english: row[at.english] ?? "",
    pinyin: row[at.pinyin] ?? "",
  }));
  const cards = all.filter((card) => card.english && card.pinyin);
  if (!cards.length) throw new Error("There are no cards in that file.");
  return { cards, skipped: all.length - cards.length };
}
