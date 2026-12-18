const { chromium } = require("playwright"),
  fs = require("fs");
(async () => {
  let b = await chromium.launch({ args: ["--single-process", "--no-zygote", "--disable-webgl"] });
  let p = await b.newPage({ reducedMotion: "reduce" });
  let dir = process.argv[2] || "layouts";
  fs.mkdirSync(dir, { recursive: true });
  try {
    p.on("pageerror", console.error);
    await p.goto("http://127.0.0.1:4180/Portfolio/?hour=2");
    await p.waitForSelector("h1");
    for (let [width, height] of [
      [1440, 900],
      [390, 844],
      [820, 1024],
      [320, 690],
      [1024, 720],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      const snap = async (key) => {
        await p.waitForTimeout(180);
        let overflow = await p.evaluate(() =>
          [
            document.documentElement,
            ...document.querySelectorAll("[role=dialog],.ns-projects,.night-panel__sheet,.tl-story"),
          ].map((e) => e.scrollWidth - e.clientWidth),
        );
        console.log(width, key, overflow);
        if (overflow.some((px) => px > 0)) throw new Error("Horizontal overflow in " + key + " at " + width);
        if ([320, 390, 1440, 820].includes(width) || key === "fallback")
          await p.screenshot({ path: dir + "/" + width + "-" + key + ".png" });
      };
      await snap("fallback");
      for (let section of ["projects", "homelab", "work", "about"]) {
        await p.evaluate((k) => (location.hash = k), section);
        let q = p.locator(".night-panel__sheet");
        await q.waitFor();
        if (section === "projects") {
          await q.locator(".ns-playlist button").first().click();
          await snap("projects");
          await q.locator(".ns-playlist button").nth(1).click();
          await q.locator(".air-stage img").first().scrollIntoViewIfNeeded();
          await q
            .locator(".air-stage img")
            .first()
            .evaluate((i) => i.decode());
          await snap("airfield");
        } else await snap(section);
        await p.keyboard.press("Escape");
        await q.waitFor({ state: "hidden" });
      }
    }
  } finally {
    await b.close();
  }
})();
