const { chromium } = require("playwright"),
  fs = require("fs");
const out = process.argv[2] || "results";
fs.mkdirSync(out, { recursive: true });
const save = (k, v) => fs.writeFileSync(out + "/" + k + ".json", JSON.stringify(v, null, 2));
(async () => {
  for (const mobile of [false, true]) {
    const id = mobile ? "mobile" : "desktop",
      viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    const b = await chromium.launch({
      args: ["--single-process", "--no-zygote", "--enable-unsafe-swiftshader"],
    });
    try {
      const p = await b.newPage({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
      const messages = [];
      p.on("console", (m) => messages.push([m.type(), m.text()]));
      p.on("pageerror", (e) => messages.push(["error", e.message]));
      p.on("requestfailed", (r) => messages.push(["failed", r.url()]));
      p.on("response", (r) => {
        if (r.status() >= 400) messages.push([r.status(), r.url()]);
      });
      await p.addInitScript(() => {
        window.samples = { tasks: [] };
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) samples.tasks.push(Math.round(e.duration));
        }).observe({ type: "longtask", buffered: true });
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) samples.lcp = e.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        let boot = false;
        new MutationObserver(() => {
          if (document.querySelector(".night-boot")) boot = true;
          else if (boot && !samples.bootGone) samples.bootGone = performance.now();
        }).observe(document, { subtree: true, childList: true });
      });
      await p.goto("http://127.0.0.1:4180/Portfolio/?perf&hour=2");
      await p.waitForFunction(
        () => window.__night && !document.querySelector(".night-boot") && __night.scene.children.length > 3,
        null,
        { timeout: 60000 },
      );
      const roomMs = await p.evaluate(() => performance.now());
      await p.waitForTimeout(3600);
      const data = await p.evaluate(async () => {
        const { gl, scene, camera } = __night,
          g = gl.getContext(),
          ext = g.getExtension("WEBGL_debug_renderer_info");
        const renderer = ext && g.getParameter(ext.UNMASKED_RENDERER_WEBGL);
        const frame = () => new Promise((r) => requestAnimationFrame(() => r(performance.now())));
        const times = [],
          calls = [],
          tris = [];
        gl.info.autoReset = false;
        let last = await frame(),
          start = last,
          a = gl.info.render.calls,
          b = gl.info.render.triangles;
        do {
          let t = await frame(),
            r = gl.info.render;
          times.push(t - last);
          last = t;
          calls.push(r.calls - a);
          tris.push(r.triangles - b);
          a = r.calls;
          b = r.triangles;
        } while (last - start < 5000);
        gl.info.autoReset = true;
        const list = (x) => x.slice().sort((a, b) => a - b),
          median = (x) => list(x)[Math.floor(x.length / 2)];
        const lights = [],
          materials = new Map(),
          textures = new Map(),
          meshes = [];
        function tex(t) {
          if (!t) return;
          if (!textures.has(t))
            textures.set(t, {
              id: textures.size,
              type: t.constructor.name,
              w: t.image?.width,
              h: t.image?.height,
              name: t.name,
              canvas: !!t.isCanvasTexture,
              renderTarget: !!t.isRenderTargetTexture,
            });
          return textures.get(t).id;
        }
        function mat(m) {
          if (!materials.has(m))
            materials.set(m, {
              id: materials.size,
              type: m.type,
              name: m.name,
              color: m.color?.getHexString(),
              roughness: m.roughness,
              metalness: m.metalness,
              emissive: m.emissive?.getHexString(),
              opacity: m.opacity,
              transparent: m.transparent,
              side: m.side,
              maps: Object.fromEntries(
                Object.entries(m)
                  .filter(([k, v]) => v?.isTexture)
                  .map(([k, v]) => [k, tex(v)]),
              ),
              uniforms: Object.keys(m.uniforms || {}),
              shader: m.fragmentShader,
            });
          return materials.get(m).id;
        }
        scene.traverse((o) => {
          let position = o.matrixWorld.elements.slice(12, 15);
          if (o.isLight)
            lights.push({ type: o.type, color: o.color.getHexString(), intensity: o.intensity, position });
          if (o.material)
            meshes.push({
              name: o.name,
              position,
              geometry: o.geometry?.type,
              materials: [o.material].flat().map(mat),
            });
        });
        tex(scene.environment);
        return {
          samples: window.samples,
          renderer,
          canvas: [g.drawingBufferWidth, g.drawingBufferHeight],
          fps: (times.length * 1000) / (last - start),
          medianMs: median(times),
          p95Ms: list(times)[Math.floor(0.95 * times.length)],
          medianCalls: median(calls),
          medianTriangles: median(tris),
          memory: gl.info.memory,
          programs: gl.info.programs.length,
          fov: camera.fov,
          paint: performance.getEntriesByType("paint"),
          navigation: performance.getEntriesByType("navigation")[0].toJSON(),
          resources: performance.getEntriesByType("resource").map((r) => r.toJSON()),
          times,
          calls,
          tris,
          lights,
          materials: [...materials.values()],
          textures: [...textures.values()],
          meshes,
        };
      });
      console.log(
        id,
        roomMs,
        data.renderer,
        data.fps,
        data.medianCalls,
        data.medianTriangles,
        data.materials.length,
      );
      await p.screenshot({ path: out + "/" + id + "-desk.png" });
      save(id, { viewport, browser: b.version(), roomMs, messages, ...data });
    } finally {
      await b.close();
    }
  }
})();
