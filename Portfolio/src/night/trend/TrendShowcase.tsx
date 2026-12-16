import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { births, drawTrend, LOOP } from "./replay";
import "./showcase.css";

function ArchiveReplay() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let alive = true;
    const still = () => drawTrend(ctx, 9);
    still();
    document.fonts.load("800 32px Bricolage").then(() => {
      if (alive && !playing) still();
    }).catch(() => {});
    let frame = 0;
    let start = 0;
    let previous = -100;
    const tick = (now: number) => {
      if (!start) start = now;
      if (now - start >= LOOP * 1000 - 500) {
        setPlaying(false);
        return;
      }
      if (now - previous >= 50) {
        drawTrend(ctx, (now - start) / 1000);
        previous = now;
      }
      frame = requestAnimationFrame(tick);
    };
    if (playing) frame = requestAnimationFrame(tick);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(el);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [playing]);

  return (
    <figure className="tl-replay">
      <canvas width={560} height={955} ref={canvas} role="img"
        aria-label="Puzzle one. US births named Jennifer peaked near 63,000 in the early 1970s. The example sketch peaks later and earns a 2.20 drawing multiplier." />
      <button type="button" onClick={() => setPlaying(!playing)}>
        {playing ? "Show result" : reduced ? "Play example animation" : "Replay the sketch"}
      </button>
      <figcaption>Round one · Nov 20, 2026<br />US Social Security Administration via TidyTuesday</figcaption>
    </figure>
  );
}

function NotebookQuestion() {
  const [answer, setAnswer] = useState<number | null>(null);
  const peak = Math.max(...births);
  const options = [30_000, 63_000, 82_000];
  const correct = Math.round(peak / 1000) * 1000;
  return (
    <details className="tl-notebook">
      <summary>Recognize the curve in the notebook?</summary>
      <p>It’s the first Trendlines puzzle. At the highest point on this chart, roughly how many US baby girls were named Jennifer per year?</p>
      <div role="group" aria-label="Estimate the peak">
        {options.map(n => (
          <button key={n} type="button" aria-pressed={answer === n} onClick={() => setAnswer(n)}>
            {n.toLocaleString("en-US")}
          </button>
        ))}
      </div>
      <p role="status">{answer !== null && (answer === correct
        ? "Exactly. The chart peaks near 63,000 in the early 1970s."
        : answer < correct ? "Higher. Look at the top grid line in the replay." : "Lower. The peak is just above 60,000.")}</p>
    </details>
  );
}

export function TrendShowcase() {
  return (
    <div className="tl-story">
      <div className="tl-lead">
        <div className="tl-pitch">
          <span>THE DAILY GRAPH GAME</span>
          <h3>Trend<wbr />lines</h3>
          <p>Could you draw the rise and fall of a baby name from memory? Sketch a curve, compare it with real data, then answer a question about the story behind it.</p>
          <a href="https://playtrendlines.com/" target="_blank" rel="noopener noreferrer">Play today’s puzzle ↗</a>
        </div>
        <ArchiveReplay />
      </div>
      <div className="tl-tech">
        <h4>From a dataset to a daily puzzle</h4>
        <p>I split the game into two jobs. Python prepares rounds ahead of time. Once a puzzle is published, the browser can run it from a single data file.</p>
        <ol>
          <li><strong>Find a shape.</strong> The pipeline screens public time series for a curve worth drawing and filters out near-duplicates.</li>
          <li><strong>Check the story.</strong> A model drafts a question. A separate check compares the answer with its cited source. Another model tries the question without seeing the answer key.</li>
          <li><strong>Publish once.</strong> Each daily set passes a schema check before it becomes a numbered JSON file. The Svelte app scores the sketch locally, weighing both height and slope.</li>
        </ol>
        <details>
          <summary>What if the score request arrives twice?</summary>
          <p>The Go service recognizes a repeat submission from the same installation for that day. It returns the original player number instead of counting another finish in SQLite.</p>
        </details>
        <NotebookQuestion />
      </div>
    </div>
  );
}
