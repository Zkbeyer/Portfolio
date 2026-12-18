// Install Playwright separately, build and start vite preview on port 4180.
// BASE_URL=http://127.0.0.1:4180/Portfolio/ node tests/room.cjs [desktop|touch|fallback]
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = new URL(process.env.BASE_URL || "http://127.0.0.1:4180/Portfolio/");
const url = new URL("?hour=2&perf", base).href;
const args = ["--single-process", "--no-zygote", "--enable-unsafe-swiftshader"];
const points = {
  books: [-2.1, 2, -1.45],
  monitor: [-0.6, 1.15, -1.34],
  trend: [0.1, 1.2, -1.3],
  plane: [1.74, 1.08, -1.5],
  pi: [-1.39, 1.93, -1.45],
  notebook: [0.2, 0.77, -0.98],
  cassette: [1.42, 0.65, -1.36],
  telescope: [2.45, 1, -1],
};

async function run(mode) {
  const touch = mode !== "desktop";
  const b = await chromium.launch({ args });
  try {
    const p = await b.newPage({
      viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 800 },
      isMobile: touch,
      hasTouch: touch,
      reducedMotion: touch ? "reduce" : "no-preference",
    });
    const errors = [],
      media = [];
    p.setDefaultTimeout(25000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.status() + " " + r.url());
      if (/\.mp3/.test(r.url())) media.push(r.url());
    });
    if (mode === "fallback")
      await p.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...a) {
          return /webgl/.test(type) ? null : get.call(this, type, ...a);
        };
      });
    await p.goto(url);
    const panel = p.locator(".night-panel [role=dialog]");
    const open = p.locator(".night-subs__open");
    const press = (key) => p.keyboard.press(key);
    const frames = () =>
      p.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
          ),
      );
    async function clickObject(id) {
      const [x, y] = await p.evaluate((pos) => {
        const { camera, gl } = window.__night;
        const v = camera.position
          .clone()
          .set(...pos)
          .project(camera);
        const r = gl.domElement.getBoundingClientRect();
        return [r.x + ((1 + v.x) * r.width) / 2, r.y + ((1 - v.y) * r.height) / 2];
      }, points[id]);
      console.log("Click", id, Math.round(x), Math.round(y));
      await p.mouse.click(x, y);
    }
    async function close() {
      await press("Escape");
      await panel.waitFor({ state: "hidden" });
      if (mode !== "fallback") {
        await open.waitFor();
        await press("Escape");
        await open.waitFor({ state: "hidden" });
        await frames();
      }
    }
    const checkWidth = async () =>
      assert(
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth + 1 &&
            [...document.querySelectorAll("[role=dialog]")].every((d) => d.scrollWidth <= d.clientWidth + 1),
        ),
        "horizontal overflow",
      );
    await p.locator("h1").waitFor();
    assert.doesNotMatch(
      await p.locator("main").innerText(),
      /DataAnnotation|k3s|lights on|lights off|light switch/i,
    );
    const work = p.getByRole("link", { name: "Work", exact: true });
    assert((await work.boundingBox())?.width >= 30, "Work link visible in the header");
    assert.equal(await p.locator(".studio-featured, .night-subs__lines").count(), 0);
    await checkWidth();
    if (mode === "fallback") {
      await p.locator(".night-hero__stage[style*=poster]").waitFor();
      assert.equal(await p.locator(".night-hero canvas").count(), 0);
    } else {
      await p.waitForFunction(
        () => window.__night && !document.querySelector(".night-boot") && __night.scene.children.length > 3,
        null,
        { timeout: 90000 },
      );
      const sample = () =>
        p.evaluate(() => {
          let power = 0,
            version = -1;
          window.__night.scene.traverse((o) => {
            if (o.isSpotLight) power += o.intensity;
            const map = o.material?.map;
            if (map?.image?.width === 560 && map.image.height === 955) version = map.version;
          });
          return { power, version };
        });
      if (!touch) await p.waitForTimeout(1100);
      await frames();
      const labels = await p.locator(".night-label").evaluateAll((items) =>
        items.filter((item) => {
          const box = item.getBoundingClientRect();
          return box.width && box.left >= 0 && box.right <= innerWidth && Number(getComputedStyle(item).opacity) > 0.8;
        }).map((item) => item.dataset.hotspot),
      );
      for (const key of touch ? ["monitor", "trend", "notebook"] : Object.keys(points)) {
        assert(labels.includes(key), "visible object label for " + key);
      }
      const first = await sample();
      assert(first.power > 0 && first.version >= 0, "illuminated room and replay texture");
      await press("l");
      await p.waitForTimeout(350); // longer than one 10 Hz replay texture interval
      await frames();
      const second = await sample();
      assert.equal(second.power, first.power, "L must not toggle lights");
      if (!touch) {
        assert(second.version > first.version, "animated portrait monitor");
        await p.emulateMedia({ reducedMotion: "reduce" });
        await frames();
      }
      const frozen = await sample();
      await frames();
      assert.equal((await sample()).version, frozen.version, "static monitor in reduced motion");
      console.log(mode, "lights and motion passed", first, second);
      if (!touch) {
        await clickObject("trend");
        await open.waitFor();
        assert.match(await open.innerText(), /trendlines/i);
        await open.click();
        const replay = panel.locator(".tl-replay");
        await replay.waitFor();
        await replay.locator("canvas").scrollIntoViewIfNeeded();
        const picture = () => replay.locator("canvas").evaluate((el) => el.toDataURL());
        const still = await picture();
        await replay.getByRole("button").click();
        await replay.getByRole("button", { name: /show result/i }).waitFor();
        await frames();
        assert((await picture()) !== still, "replay canvas changed");
        await replay.getByRole("button").click();
        await panel.locator(".tl-notebook summary").click();
        await panel.getByRole("button", { name: "63,000" }).click();
        await panel.getByText(/Exactly. The chart/).waitFor();
        await close();
        await clickObject("monitor");
        await open.waitFor();
        assert.match(await open.innerText(), /projects/i);
        await press("ArrowDown");
        await press("Enter");
        await panel.locator(".air-study").waitFor();
        console.log("keyboard, replay passed");
        await close();
        await clickObject("plane");
        await open.click();
        const gallery = panel.locator(".air-gallery");
        for (const label of ["GIS to 3D", "Day & night", "Spirit", "Creve Coeur", "Lambert"]) {
          await gallery.getByRole("button", { name: label }).click();
          const img = gallery.locator("img").first();
          await img.scrollIntoViewIfNeeded();
          await img.evaluate((el) => el.decode());
          if (await gallery.getByRole("slider").count()) {
            const slider = gallery.getByRole("slider");
            const value = Number(await slider.inputValue());
            await slider.press("ArrowRight");
            assert.equal(Number(await slider.inputValue()), value + 1);
          }
        }
        await close();
        await clickObject("pi");
        await open.click();
        await panel.getByRole("button", { name: "Submit a score" }).click();
        await panel.locator("li").filter({ hasText: "SQLite" }).waitFor();
        await panel.getByRole("button", { name: "Load a puzzle" }).click();
        await panel.locator("li").filter({ hasText: "Static JSON" }).waitFor();
        await close();
        await clickObject("books");
        await open.click();
        await panel.getByText("February 1, 2027", { exact: true }).waitFor();
        await close();
        await clickObject("telescope");
        await open.click();
        await panel.locator("a[href^='mailto:']").waitFor();
        await close();
        await clickObject("notebook");
        await open.waitFor();
        assert.match(await open.innerText(), /PDF/i);
        await press("Escape");
        await frames();
        const pdf = await p.locator("nav a[href$='.pdf']").getAttribute("href");
        const response = await p.request.get(new URL(pdf, url).href);
        assert(response.ok() && (await response.body()).subarray(0, 5).toString() === "%PDF-");
        assert.equal(media.length, 0, "no eager audio");
        const loaded = p.waitForResponse((r) => /\.mp3/.test(r.url()) && r.ok());
        await clickObject("cassette");
        await loaded;
        await p.locator(".night-nav__sound[aria-pressed=true]").click();
        await p.locator(".night-nav__sound[aria-pressed=false]").waitFor();
        await p.locator('nav a[href="#work"]').click();
        await panel.getByText("February 1, 2027", { exact: true }).waitFor();
        await press("Tab");
        assert(await panel.evaluate((el) => el.contains(document.activeElement)), "modal keyboard focus");
        await press("Escape");
        await panel.waitFor({ state: "hidden" });
        await frames();
        assert.equal((await sample()).power, first.power, "lighting after navigation");
      }
    }
    if (touch) {
      for (const [name, selector] of [
        ["Trendlines", ".tl-story"],
        ["Airfields", ".air-gallery"],
        ["Homelab", ".lab-flow"],
      ]) {
        console.log(mode, name);
        await p.locator(".night-subs__explore").tap();
        const sheet = p.locator("dialog.night-sheet");
        await sheet.getByRole("button", { name: new RegExp("^" + name, "i") }).tap();
        if (mode !== "fallback") await open.tap();
        await panel.locator(selector).waitFor();
        await checkWidth();
        await close();
      }
    }
    assert.deepEqual(errors, []);
    console.log("PASS", mode);
  } finally {
    await b.close();
  }
}
(async () => {
  const modes = process.argv.slice(2);
  for (const mode of modes.length ? modes : ["desktop", "touch", "fallback"]) await run(mode);
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
