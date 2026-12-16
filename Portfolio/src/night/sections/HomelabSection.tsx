import { useState } from "react";
import { projects } from "../../content/site";
import "./professional.css";

const lab = projects.find((p) => p.id === "homelab")!;

const routes = [
  {
    label: "Load a puzzle",
    endpoint: "Puzzle file",
    note: "Static JSON",
    detail: "Caddy serves the Svelte app and a prebuilt puzzle. Cloudflare can cache the puzzle, so repeat visits can skip the trip to the Pi.",
  },
  {
    label: "Submit a score",
    endpoint: "Go API",
    note: "SQLite",
    detail: "Caddy forwards the submission to Go. The service writes scores to a SQLite database on a persistent volume, so replacing the container keeps the scores.",
  },
];

export function HomelabSection() {
  const [route, selectRoute] = useState(0);
  const { endpoint, note, detail } = routes[route];
  return (
    <div className="lab-flow">
      <div className="ns-prose">
        <p className="ns-lede">{lab.tagline}</p>
        <p>{lab.description}</p>
      </div>
      <figure>
        <figcaption>Request paths · Docker Compose on Raspberry Pi</figcaption>
        <div className="lab-flow__controls" role="group" aria-label="Choose a request">
          {routes.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={route === i} onClick={() => selectRoute(i)}>
              {label}
            </button>
          ))}
        </div>
        <ol aria-label="Request to origin on a cache miss">
          <li>Browser<small>HTTPS</small></li>
          <li>Cloudflare<small>Tunnel</small></li>
          <li>Caddy<small>Routing</small></li>
          <li key={endpoint}>{endpoint}<small>{note}</small></li>
        </ol>
        <p aria-live="polite">{detail}</p>
      </figure>
      <div className="ns-prose">
        <h3>Why split the two?</h3>
        <p>
          Players can still draw a prediction and reveal the answer from a downloaded puzzle
          even if the score service is unavailable. The leaderboard needs the API. The chart doesn’t.
        </p>
      </div>
      <p className="ns-links">
        <a href={lab.links[0].href} target="_blank" rel="noopener">
          {lab.links[0].label} <span aria-hidden="true">↗</span>
        </a>
      </p>
    </div>
  );
}
