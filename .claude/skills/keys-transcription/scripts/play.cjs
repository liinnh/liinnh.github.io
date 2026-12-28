// node play.cjs PAGE_URL ID phone|desktop [SHOT_DIR]
// ID is a song (wash-away) or a whole tab (funk). Starts every player, checks that only one plays at a time, that the
// page doesn't slide sideways, and that nothing errors. With SHOT_DIR it also takes a picture of each part.
const { chromium, devices } = require("playwright");
const [, , url, id, device, shots] = process.argv;
if (!device) { console.log("node play.cjs PAGE_URL ID phone|desktop [SHOT_DIR]"); process.exit(1); }
(async () => {
  const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const { defaultBrowserType, ...phone } = devices["iPhone 13"];
  const page = await (await browser.newContext(device === "phone" ? phone : { viewport: { width: 1280, height: 900 } })).newPage();
  const errors = [], stuck = [], together = [];
  await page.route(/youtube|google|gstatic|ggpht/, (r) => r.abort());
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => { if (r.status() >= 400 && r.url().startsWith(new URL(url).origin)) errors.push(r.status() + " " + r.url()); });
  await page.goto(url + "#" + id); // opens the right tab
  const all = `#${id} .paper`;
  await page.waitForFunction((s) => document.querySelector(s) && [...document.querySelectorAll(s)].every((p) => p.querySelector("svg")), all);
  const parts = await page.$$(`#${id} .part`);
  if (shots) {
    require("fs").mkdirSync(shots, { recursive: true });
    await page.addStyleTag({ content: "header{position:static!important}" });
    for (const p of parts) await p.screenshot({ path: `${shots}/${await p.getAttribute("id")}-${device}.png` });
  }
  for (const p of parts) {
    const pid = await p.getAttribute("id");
    await (await p.$(".abcjs-midi-start")).click();
    await page.waitForFunction((i) => document.getElementById(i).querySelector(".abcjs-midi-clock").textContent !== "0:00", pid, { timeout: 9000 }).catch(() => stuck.push(pid));
    if ((await page.$$(".abcjs-midi-start.abcjs-pushed")).length !== 1) together.push(pid);
  }
  // clientWidth, not innerWidth: a phone browser widens innerWidth to fit, which hides the problem
  const sideways = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const ok = parts.length && !stuck.length && !together.length && !errors.length && !sideways;
  console.log(ok ? "OK" : "PROBLEM", device, id, `${parts.length} parts`, JSON.stringify({ stuck, together, sideways, errors }));
  await browser.close();
})();
