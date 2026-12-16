// Public puzzle #1, round 1. US Social Security Administration via TidyTuesday.
// This is a local illustration. No player data, tracking or requests to the game.
export const births = [
  2888.5, 3451, 4045.5, 5094, 6057.5, 8253.5, 11369, 14083, 18224, 30276, 51470.5,
  63027.5, 60648.5, 59219, 56520.5, 57712.5, 55728.5, 46605.5, 34442, 25941,
  21449, 16783.5, 13343, 11783, 10651, 9154, 8050.5, 6188.5, 4957.5, 3388.5,
  2448, 1806, 1402, 1100.5,
];
const guess = [
  3,4,7,10,12,14,18,23,26,28,31,35,40,45,51,54,50,42,37,33,26,22,17,12,11,10,9,7,7,6,6,5,5,4,
].map(v => v * 1000);
const ink = "#111111";
const field = "#3fd18f";
const fraction = (v: number) => Math.max(0, Math.min(1, v));
const x = (i: number) => 70 + i * 14;
const y = (v: number) => 662 - v * 0.00535;
export const LOOP = 12;

/** Paint a 560 × 955 monitor. The fully revealed frame is at 9 seconds. */
export function drawTrend(c: CanvasRenderingContext2D, seconds: number) {
  const t = seconds % LOOP;
  const progress = fraction((t - 0.3) / 4.6);
  const reveal = fraction((t - 6) / 2.1);
  c.save();
  c.fillStyle = field;
  c.fillRect(0, 0, 560, 955);
  c.lineCap = "round";
  c.lineJoin = "round";
  c.textBaseline = "middle";
  function text(value: string, left: number, top: number, size: number, color = ink, weight = 800) {
    c.fillStyle = color;
    c.font = weight + " " + size + "px Bricolage, 'DM Sans Variable', sans-serif";
    c.fillText(value, left, top, 504);
  }
  function stroke(w: number, color = ink) {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke();
  }
  function line(values: number[], portion: number, dashed: boolean) {
    const end = (values.length - 1) * portion;
    const i = Math.min(values.length - 2, Math.floor(end));
    const top = y(values[i] + (values[i + 1] - values[i]) * (end - i));
    c.beginPath();
    for (let j = 0; j <= i; j++) c.lineTo(x(j), y(values[j]));
    c.lineTo(x(end), top);
    if (dashed) c.setLineDash([3, 12]);
    stroke(dashed ? 6 : 8);
    c.setLineDash([]);
    return [x(end), top];
  }

  text("Trendlines", 28, 52, 40);
  c.textAlign = "right";
  text("ROUND 1   /   EASY", 532, 52, 21);
  c.beginPath();
  c.moveTo(28, 94);
  c.lineTo(532, 94);
  stroke(3);
  c.textAlign = "left";
  text("Baby girls named", 28, 150, 52);
  text("Jennifer", 28, 201, 52);
  text("US births per year", 29, 250, 26, ink, 500);
  text("JENNIFER", 28, 484, 114, "#11111116");
  for (const n of [0, 20, 40, 60]) {
    const top = y(n * 1000);
    text(n ? n + "k" : "0", 20, top, 21, "#193a2c", 600);
    c.beginPath();
    c.moveTo(70, top);
    c.lineTo(532, top);
    stroke(2, "#11111155");
  }
  text("1950", 70, 690, 22);
  text("2017", 480, 690, 22);
  const [px, py] = line(guess, progress, reveal > 0);
  if (reveal) line(births, reveal, false);

  c.textAlign = "center";
  if (reveal === 1) {
    text("How it really went", 280, 753, 35);
    text("━  Real       ···  Sketch", 280, 800, 25, ink, 600);
    // Precomputed with Trendlines' drawing scorer for the illustrative sketch.
    text("×2.20", 280, 884, 98);
  } else {
    text(reveal ? "How it really went" : progress === 1 ? "Ready?" : "Draw to 2017", 280, 772, 31);
    c.fillStyle = ink;
    c.beginPath();
    c.roundRect(30, 824, 500, 96, 48);
    c.fill();
    text(reveal ? "Revealing…" : "Lock it in", 280, 873, 37, "#fff7dc");
    if (!reveal) {
      const slide = fraction((t - 5) / 0.65);
      c.translate(px + (410 - px) * slide, py + (860 - py) * slide);
      if (t > 5.72 && t < 5.88) c.scale(0.78, 0.78);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(10, 49);
      c.lineTo(20, 30);
      c.lineTo(40, 27);
      c.closePath();
      c.fillStyle = "#fff7dc";
      c.fill();
      stroke(4);
    }
  }
  c.restore();
  if (t > 11.5 || t < 0.3) {
    c.save();
    c.globalAlpha = t > 11.5 ? (t - 11.5) * 2 : 1 - t / 0.3;
    c.fillStyle = field;
    c.fillRect(0, 275, 560, 680);
    c.restore();
  }
}
