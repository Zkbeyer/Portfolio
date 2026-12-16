import { useState } from "react";
import { asset } from "../../content/site";

const repo = "https://github.com/Zkbeyer/airfield-gis-pipeline";
const views = [
  { file: "lambert", label: "Lambert", alt: "The arched terminal roof and control tower at St. Louis Lambert International Airport", caption: "KSTL · Terminal 1 and the concourses at Lambert." },
  { file: "gis-to-3d", label: "GIS to 3D", alt: "Lambert runway, shoulder and taxiway polygons aligned with their Blender surfaces", caption: "KSTL · Compare the GeoPackage layers with the pavement they generated.", layers: ["GIS", "Blender"] },
  { file: "runway-06", label: "Day & night", alt: "The approach to runway 06 at Lambert in daylight and under airfield lighting", caption: "KSTL · The same approach to runway 06 in two lighting conditions.", layers: ["Day", "Night"] },
  { file: "spirit", label: "Spirit", alt: "Parallel runways at Spirit of St. Louis Airport beside the Missouri River", caption: "KSUS · Spirit of St. Louis Airport and the Missouri River floodplain." },
  { file: "creve-coeur", label: "Creve Coeur", alt: "Hangar rows and apron at Creve Coeur Airport", caption: "1H0 · Hangars at Creve Coeur Airport." },
];

function AirfieldGallery() {
  const [index, select] = useState(0);
  const [split, move] = useState(46);
  const { file, label, alt, caption, layers } = views[index];
  const src = asset(`projects/airfield/${file}.webp`);
  return (
    <figure className="air-gallery" aria-label="Airfield visualizations">
      <div className={`air-stage air-stage--${file}`}>
        {layers ? (
          <>
            <div className="air-layer"><img src={src} alt={alt} loading="lazy" /></div>
            <div className="air-layer air-layer--left" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
              <img src={src} alt="" loading="lazy" />
            </div>
            <span className="air-handle" aria-hidden="true" style={{ left: split + "%" }}>↔</span>
            <input type="range" min="0" max="100" value={split}
              aria-label={`Compare ${layers[0]} and ${layers[1]}`}
              aria-valuetext={`${split}% ${layers[0]}, ${100 - split}% ${layers[1]}`}
              onChange={(e) => move(e.currentTarget.valueAsNumber)} />
            <span className="air-label">{layers[0]}</span><span className="air-label">{layers[1]}</span>
          </>
        ) : <img src={src} alt={alt} loading="lazy" />}
      </div>
      <div className="air-picks" role="group" aria-label="Choose a view">
        {views.map((view, i) => (
          <button key={view.file} type="button" aria-pressed={index === i} onClick={() => select(i)}>{view.label}</button>
        ))}
      </div>
      <figcaption>
        <span aria-live="polite">{caption} </span>
        <a href={src} target="_blank" rel="noopener">Full image<span className="sr-only"> of {label}</span> ↗</a>
        <small>Offline Blender views made after handoff, separate from Boeing’s simulator. © 2026 The Boeing Company · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · <a href={repo + "/blob/main/LICENSE"} target="_blank" rel="noopener">Data credits</a></small>
      </figcaption>
    </figure>
  );
}

export function AirfieldStudy() {
  return (
    <div className="air-study">
      <p className="ns-meta">University of Missouri · Boeing-sponsored capstone</p>
      <h3 className="ns-track__name">Airfield GIS Pipeline</h3>
      <p className="ns-lede">Our five-person team reconstructed three St. Louis airfields for flight simulation, covering a 15-nautical-mile radius around each.</p>
      <AirfieldGallery />
      <h4>From surveyed points to painted lines</h4>
      <p>I built GeoPackages and a QGIS project for the three fields, using FAA survey data to locate runway ends and thresholds. I refined lighting positions using OpenStreetMap and wrote scripts to build the layers.</p>
      <div className="air-totals" aria-label="Core airfield dataset at handoff">
        <span><b>15</b>core layers</span><span><b>8,211</b>records</span><span><b>8,162</b>with geometry</span>
      </div>
      <p>Of the core records we delivered, 49 lacked geometry. We excluded them from spatial conversion and counted the regional road and building datasets separately.</p>
      <h4>One dataset, two outputs</h4>
      <ol className="air-process">
        <li><strong>Survey &amp; validate</strong> We used Python and QGIS to measure in meters, then checked runway lengths against FAA records. They matched within one foot.</li>
        <li><strong>Build the terrain</strong> At Lambert, the elevation grid differed from surveyed runway ends by up to 16 meters. The team blended in lidar near the field before fitting pavement and markings to the ground.</li>
        <li><strong>Deliver</strong> The datasets fed both the Blender environments and a separate export in Boeing’s image-generator format. We kept features without a matching type in a separate file.</li>
      </ol>
      <details>
        <summary>Team &amp; validation notes</summary>
        <p>I worked with Hayden Dumm, Braeden Penrod, Kyle Blank and Luke Snyder. Together we covered GIS, terrain, buildings, lighting, vegetation, infrastructure, scene assembly, validation and delivery.</p>
        <p>The runway length check applies to lengths alone. Imagery showed some standard markings 3–10 feet from the actual paint.</p>
      </details>
      <p className="ns-links">
        <a href={repo} target="_blank" rel="noopener">Project repository ↗</a>
        <a href="https://github.com/user-attachments/assets/b26a0358-5252-421c-a1d4-ccfd25681ea6" target="_blank" rel="noopener">30s Blender flythrough ↗</a>
      </p>
    </div>
  );
}
