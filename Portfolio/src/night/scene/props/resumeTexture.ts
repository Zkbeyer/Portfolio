import { births } from "../../trend/replay";
import { CanvasTexture, SRGBColorSpace } from "three";
import { experience, person, projects } from "../../../content/site";
import { PALETTE } from "../../palette";
import { seeded } from "./seeded";

const W = 384;
const H = 532;
const INK = "#29261f";
const RUST = "#9c361a";

// A two-page editorial summary, independent of the downloadable résumé PDF.
export function resumeTexture(page: 0 | 1) {
  const c = document.createElement("canvas");
  c.width = W * 2;
  c.height = H * 2;
  const ctx = c.getContext("2d")!;
  ctx.scale(2, 2);
  const rnd = seeded(page === 0 ? 101 : 202);
  const edge = page === 0 ? W : 0;
  const paper = ctx.createLinearGradient(edge, 0, W - edge, 0);
  paper.addColorStop(0, "#c5b79f");
  paper.addColorStop(.09, "#f5eddc");
  paper.addColorStop(.8, "#fbf4e6");
  paper.addColorStop(1, "#eee4d1");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(108,73,47,.045)";
  for (let i = 0; i < 8500; i++) ctx.fillRect(rnd() * W, rnd() * H, 1.6, .65);

  const text = (line: string, y: number, font = "17px Arial", color = INK) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(line, 27, y, W - 54);
  };
  const label = (line: string, y: number) => text(line.toUpperCase(), y, "bold 15px monospace", RUST);
  const title = (line: string, y: number) => text(line, y, "bold 23px Georgia");
  const rule = (y: number) => {
    ctx.fillStyle = PALETTE.accent;
    ctx.fillRect(27, y, W - 54, 2);
  };

  label(page ? "02   /   Selected projects" : "01   /   Engineering notes", 42);
  rule(55);
  if (page === 0) {
    text(person.name, 104, "bold 35px Georgia");
    text(person.title, 132);
    label("Expected   /   " + person.next.expectedStart, 187);
    title(person.next.org, 219);
    text(person.next.role, 248);
    label(experience[0].period, 302);
    title("Garmin internship", 334);
    text("Automated Test Equipment", 363);
    label("Education", 418);
    title(person.education.school, 450);
    text(person.education.degree, 478);
  } else {
    projects.slice(0, 3).forEach((project, i) => {
      title(project.name, 105 + i * 83);
      text(project.tagline, 132 + i * 83);
    });
    // A pencilled clue to the archived round on the adjacent monitor.
    ctx.save();
    ctx.translate(241, 104);
    ctx.rotate(-0.06);
    ctx.strokeStyle = "#176452";
    ctx.lineWidth = 2;
    ctx.beginPath();
    births.forEach((n, i) => ctx.lineTo(i * 3.25, -n / 1800));
    ctx.stroke();
    ctx.restore();
    // A hand-drawn miniature of the measured report-load improvement.
    label("Garmin   /   Report load time", 354);
    for (const [i, seconds] of [33, 1.6].entries()) {
      const y = 383 + i * 43;
      ctx.fillStyle = i === 0 ? RUST : "#226451";
      ctx.fillRect(27, y, seconds * 7, 16);
      ctx.font = "bold 18px Georgia";
      ctx.fillText(seconds + " s", 38 + seconds * 7, y + 14);
    }
    text("Before and after SQL changes", 483, "italic 17px Georgia");
  }

  const texture = new CanvasTexture(c);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
