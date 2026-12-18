# Interactive portfolio · December 2026

Working branch feature/portfolio-redesign · baseline 33858c3. Keep main untouched.

## Direction
Keep the walnut desk, practical lamps, rain and music. The baseline has an orange wash, silhouetted furniture, floating props and a largely empty portrait crop. Aim for a warmly lit study against cooler blue window light, with directional grain and local occlusion, a clearer bank of monitors and uncluttered typography. Let the second display, model plane and Pi lead to product, team and operations stories. Keep direct HTML access.

## Progress
- [x] 0–1 · Verified writable clean checkout, original 33 frames, dependency install, selected direction.
- [x] 2 · Entrance, lighting, surfaces, geometry and camera blocking
- [x] 3 · Trendlines replay and showcase
- [x] 4 · Airfield case study and attribution
- [x] 5–6 · Infrastructure and professional verification
- [x] 7–8 · Interface, accessibility and rendering efficiency
- [x] 9–10 · Input checks, visual review, production comparison and handoff

First review exposed a hard rectangle around the bias glow, strong green Pi spill and a cropped telescope. Tapered the glow, removed the point light and reframed the lens. A later review caught a mismatched Garmin ticket by the airfield hotspot. Replaced it with a survey pass. Project documentation and public media authorization are recorded in the verification notes. User authorized a replacement public résumé.

## Reviewing the room

From the repository root, use the nested Vite app. Run the last two commands in separate terminals from that directory.

```sh
cd Portfolio
npm ci
npm run lint
npm run build
npm run dev -- --host 127.0.0.1 --port 5183 --strictPort
npm run preview -- --host 127.0.0.1 --port 4180 --strictPort
```

Open http://127.0.0.1:4180/Portfolio/ for production or http://127.0.0.1:5183/Portfolio/ for development. Add ?hour=2 or ?hour=12 for repeatable window light. Add &perf for renderer inspection. The preview uses the last build.

### Browser checks

From the app directory in a third terminal, keep the runner and its output outside the app.

```sh
harness=$(mktemp -d)
npm install --prefix "$harness" playwright@1.61.1
export NODE_PATH="$harness/node_modules"
"$harness/node_modules/.bin/playwright" install chromium
node tests/room.cjs
node tests/layout.cjs "$harness/layouts"
node tests/entrance.cjs "$harness/frames"
node tests/capture.cjs "$harness/frames"
node tests/measure.cjs "$harness/frames"
echo "$harness"
```

Room checks accept desktop, touch or fallback as an optional argument. The six-width layout sweep uses the still fallback. Entrance holds the scene chunk only for screenshots. Camera capture uses development mode to select views. Measure uses a fresh production page per viewport with normal motion, DPR 1, and no artificial delay. It records frame deltas across all passes for at least five seconds after settling. Software Chromium results vary with CPU load. Renderer resource counts are snapshots.

For native profiling, confirm WebGL hardware acceleration in chrome://gpu, use a normal window with motion enabled, and record a cold reload followed by a separate ten-second idle trace in DevTools Performance. Repeat while opening the portrait monitor, aircraft and Pi. Compare at fixed zoom, size and power mode with three runs per build. Inspect frame times, long tasks and memory after repeatedly opening and closing the studies. Check a physical phone in portrait and landscape.

See [project credits](project-verification.md), [Trendlines](trend-verification.md) and [professional details](professional-verification.md) before refreshing copy or media.
