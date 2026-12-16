import { person, skills } from "../../content/site";
import { Interests } from "./Interests";

/**
 * About (the telescope's panel): polaroid, a short first-person intro, education, interests
 * and contact. Facts only from `content/site.ts`.
 */
export function AboutSection() {
  const { education: ed } = person;
  const first = person.shortName.split(" ")[0];
  return (
    <div className="ns-about">
      <figure className="ns-about__polaroid">
        <img className="ns-about__photo" src={person.photo.src} alt={person.photo.alt} width={800} height={1000} decoding="async" loading="lazy" />
        <figcaption className="hand">{first} · Mizzou CS</figcaption>
      </figure>
      <div className="ns-prose">
        <p className="ns-lede">
          I’m {first}. I study computer science at Mizzou. I like following a problem from the data to the machine that runs the software. For Trendlines, that machine is a Raspberry Pi.
        </p>
        <h3>Education</h3>
        <dl className="ns-facts">
          <dt>School</dt>
          <dd>{ed.school}</dd>
          <dt>Degree</dt>
          <dd>{ed.degree}</dd>
          <dt>Certificate</dt>
          <dd>{ed.certificate}</dd>
          <dt>GPA</dt>
          <dd>{ed.gpa}</dd>
          <dt>Expected</dt>
          <dd>{ed.graduation}</dd>
        </dl>
        <h3>Say hi</h3>
        <p className="ns-links">
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.links.github} target="_blank" rel="noopener">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={person.links.linkedin} target="_blank" rel="noopener">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={person.links.resume} target="_blank" rel="noopener">
            Resume (PDF) <span aria-hidden="true">↗</span>
          </a>
        </p>
        <h3>Technical skills</h3>
        <dl className="profile-skills">
          {Object.entries(skills).map(([area, tools]) => (
            <div key={area}><dt>{area}</dt><dd>{tools.join(" · ")}</dd></div>
          ))}
        </dl>
        <h3>Off the clock</h3>
        <Interests />
      </div>
    </div>
  );
}
