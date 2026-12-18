const { chromium } = require("playwright"),
  fs = require("fs");
const out = process.argv[2] || "results";
fs.mkdirSync(out, { recursive: true });
(async () => {
  for (const id of process.argv.slice(3).length ? process.argv.slice(3) : ["desktop", "mobile"]) {
    const mobile = id === "mobile",
      viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    const b = await chromium.launch({
      args: ["--single-process", "--no-zygote", "--enable-unsafe-swiftshader"],
    });
    const log = [];
    try {
      const p = await b.newPage({
        viewport,
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      p.on("console", (m) => {
        if (["warning", "error"].includes(m.type())) log.push([m.type(), m.text()]);
      });
      p.on("pageerror", (e) => log.push(["error", e.message]));
      const snap = async (name, fullPage = false) => {
        await p.waitForTimeout(550);
        await p.screenshot({ path: out + "/" + id + "-" + name + ".png", fullPage, timeout: 60000 });
        console.log(id, name);
      };
      await p.goto("http://127.0.0.1:5183/Portfolio/?perf&hour=2");
      await p.waitForFunction(
        () => window.__night && !document.querySelector(".night-boot") && __night.scene.children.length > 3,
        null,
        { timeout: 90000 },
      );
      await p.waitForTimeout(1600);
      const focus = async (key) =>
        p.evaluate(async (k) => (await import("/Portfolio/src/night/scene/focus.ts")).focusOn(k), key);
      await snap("reference");
      if (!mobile) {
        await p
          .addStyleTag({
            content:
              ".night-top,.night-subs,.night-scroll,.night-label,.night-hero__stage::after { visibility:hidden!important }",
          })
          .then(async (style) => {
            await snap("poster");
            await style.evaluate((s) => s.remove());
          });
      }
      for (const [i, k] of [
        "trend",
        "plane",
        "monitor",
        "pi",
        "telescope",
        "notebook",
        "cassette",
        "books",
      ].entries()) {
        if (mobile && i < 6) {
          await p.locator(".night-subs__explore").tap();
          if (!i) await snap("menu");
          await p.locator(".night-sheet li button").nth(i).tap();
        } else await focus(k);
        await p.waitForFunction(
          async (k) => (await import("/Portfolio/src/night/scene/focus.ts")).getFocus() === k,
          k,
        );
        await p.evaluate(
          () =>
            new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
            ),
        );
        log.push([
          k,
          await p.evaluate(() => [
            __night.camera.position.toArray(),
            __night.camera.fov,
            document.querySelector(".night-subs")?.innerText,
          ]),
        ]);
        await snap(k);
        await p.keyboard.press("Escape");
      }
      await p.waitForTimeout(750);
      await snap("full", true);
      for (const name of ["work", "projects", "homelab", "about"]) {
        await p.evaluate((k) => (location.hash = k), name);
        await p.locator("[role=dialog]").first().waitFor();
        await snap(name);
        const panel = p.locator(".night-panel__sheet");
        if (name === "projects") {
          await panel.locator(".tl-lead").scrollIntoViewIfNeeded();
          await snap("showcase");
          await panel.locator(".ns-playlist button").nth(1).click();
          await panel.locator(".air-stage img").first().scrollIntoViewIfNeeded();
          await panel
            .locator(".air-stage img")
            .first()
            .evaluate((i) => i.decode());
          await snap("airfields");
          await panel.getByRole("button", { name: "Day & night" }).click();
          await panel
            .locator(".air-stage img")
            .first()
            .evaluate((i) => i.decode());
          await snap("comparison");
        }
        if (name === "homelab") {
          await panel.getByRole("button", { name: "Submit a score" }).click();
          await panel.locator("figure").scrollIntoViewIfNeeded();
          await snap("score");
        }
        await p.keyboard.press("Escape");
        await p.waitForTimeout(400);
      }
      await p.goto("http://127.0.0.1:5183/Portfolio/?perf&hour=12");
      await p.waitForFunction(
        () => window.__night && !document.querySelector(".night-boot") && __night.scene.children.length > 3,
        null,
        { timeout: 90000 },
      );
      await p.waitForTimeout(1300);
      await snap("day");
      await p.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (t, ...args) {
          return /webgl/.test(t) ? null : get.call(this, t, ...args);
        };
      });
      await p.reload();
      await p.waitForSelector(".night-hero__stage[style]");
      await snap("fallback");
    } finally {
      fs.writeFileSync(out + "/" + id + "-checks.json", JSON.stringify(log, null, 2));
      await b.close();
    }
  }
})();
