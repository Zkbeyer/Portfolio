import { useRef, type KeyboardEvent } from "react";
import { projects } from "../../content/site";
import { STATUS_LABEL, setProjectCursor, useProjectCursor } from "../ui/projectCursor";
import { TrendShowcase } from "../trend";
import { AirfieldStudy } from "./AirfieldStudy";
import { Tags } from "./Tags";
import "./projects.css";

const num = (i: number) => String(i + 1).padStart(2, "0");

function ProjectView({ index }: { index: number }) {
  const p = projects[index];
  if (p.id === "trendlines") return <TrendShowcase />;
  if (p.id === "boeing-capstone") return <AirfieldStudy />;
  return (
    <div className="ns-track">
      <p className="ns-meta">{STATUS_LABEL[p.status] ?? p.status}</p>
      <h3 className="ns-track__name">{p.name}</h3>
      <p className="ns-lede">{p.tagline}</p>
      {p.image && <img className="ns-track__shot" src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" decoding="async" />}
      <p>{p.description}</p>
      <Tags items={p.stack} />
      <p className="ns-links">
        {p.id === "homelab" && <a href="#homelab">Explore the infrastructure →</a>}
        {p.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label} <span aria-hidden="true">↗</span></a>
        ))}
      </p>
    </div>
  );
}

/** Shared with the desk monitor. Keep the active project visible when switching from deep in a long study. */
export function ProjectsSection() {
  const cursor = useProjectCursor();
  const list = useRef<HTMLOListElement>(null);
  const view = useRef<HTMLElement>(null);

  const choose = (index: number) => {
    setProjectCursor(index);
    if (view.current && view.current.getBoundingClientRect().top < 0) {
      view.current.scrollIntoView({ block: "start" });
    }
  };

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (cursor + d + projects.length) % projects.length;
    choose(next);
    list.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  };

  return (
    <div className="ns-projects project-index">
      <ol className="ns-playlist" ref={list} aria-label="Projects" onKeyDown={onKey}>
        {projects.map((proj, i) => (
          <li key={proj.id}>
            <button
              type="button"
              className="ns-playlist__track"
              aria-current={i === cursor ? "true" : undefined}
              onClick={() => choose(i)}
            >
              <span className="ns-playlist__num" aria-hidden="true">{num(i)}</span>
              <span className="ns-playlist__name">{proj.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <span role="status" className="sr-only">{projects[cursor].name}</span>
      <article ref={view} aria-label={projects[cursor].name}>
        <ProjectView index={cursor} key={projects[cursor].id} />
      </article>
    </div>
  );
}
