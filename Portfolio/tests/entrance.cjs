// Freeze only the lazy import so the transient loading message is reproducible.
const { chromium } = require("playwright"),
  fs = require("node:fs");
const out = process.argv[2] || "results";
fs.mkdirSync(out, { recursive: true });
(async () => {
  for (const [id, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
  ]) {
    const browser = await chromium.launch({
      args: ["--single-process", "--no-zygote", "--enable-unsafe-swiftshader"],
    });
    try {
      const p = await browser.newPage({ viewport: { width, height }, isMobile: id === "mobile" });
      let unblock;
      const gate = new Promise((resolve) => {
        unblock = resolve;
      });
      await p.route("**/NightCanvas-*.js", async (route) => {
        await gate;
        await route.continue().catch(() => {});
      });
      try {
        await p.goto("http://127.0.0.1:4180/Portfolio/?hour=2", { waitUntil: "domcontentloaded" });
        await p.waitForSelector(".night-boot");
        await p.waitForTimeout(1200);
        await p.screenshot({ path: out + "/" + id + "-entrance.png" });
      } finally {
        unblock();
        await p.close();
      }
    } finally {
      await browser.close();
    }
  }
})();
