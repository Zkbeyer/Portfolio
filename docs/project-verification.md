# Selected work · 16 December 2026

## Airfield GIS Pipeline

[Public README at 11428a6c](https://github.com/Zkbeyer/airfield-gis-pipeline/blob/11428a6c/README.md) documents the team, sponsor, post-handoff images, geospatial workflow and limitations. The original [handoff](https://github.com/Zkbeyer/airfield-gis-pipeline/commit/15c0b515d7f7be9e78ef1e59a71c6aa91af7e4d5) covered KSTL, KSUS and 1H0. Five core layers at each field yield 15 layers with 8,211 records in total, of which 8,162 have geometry. The remaining 49 are excluded from spatial conversion. Regional data within the three overlapping 15-nautical-mile study radii are separate from those core records. The one-foot validation refers only to runway length, and individual marking alignment varied.

Zack’s commits [d75b201](https://github.com/Zkbeyer/airfield-gis-pipeline/commit/d75b201) and [a77f0f4](https://github.com/Zkbeyer/airfield-gis-pipeline/commit/a77f0f4) support the QGIS, GeoPackage, lighting data and scripting credits. The public credits list Zack Beyer, Hayden Dumm, Braeden Penrod, Kyle Blank and Luke Snyder. Terrain, modeling, vegetation, lighting, scene integration and sponsor output are reported collectively. Boeing sponsored the university capstone.

### Media

The five local WebPs come directly from [showcase](https://github.com/Zkbeyer/airfield-gis-pipeline/tree/11428a6c/showcase). The originals were already optimized. Keeping them intact preserves labels, fine markings and image quality. Lambert’s terminal introduces the work. CSS aligns the two halves of gis-to-3d.webp and runway-06.webp for interactive comparison. Full-image links preserve their legends. Spirit and Creve Coeur show the different scales. Only the selected view is requested. The 30-second flythrough is linked externally.

The renderings were made offline in Blender after handoff. The public [license](https://github.com/Zkbeyer/airfield-gis-pipeline/blob/11428a6c/LICENSE) reserves rights to The Boeing Company. The portfolio owner confirmed written authorization for the showcase stills in this session. This authorization does not license general reuse. The gallery links to third-party attribution terms, including OpenStreetMap. No project source, databases, sponsor deliverables or video files were transferred.

## Supporting work

- [FaultInjector](https://github.com/Zkbeyer/FaultInjector) at local 5e9581d has a .NET 10 project, Docker Compose, runtime rule handlers and custom middleware for latency, errors and timeouts. The project references YARP but the inspected middleware handles forwarding itself.
- [MU Planner](https://github.com/Zkbeyer/mu-planner) uses Next.js 14, Python catalog, degree, grade and rating scrapers, and scheduled GitHub Actions. The repository supplies no evidence for a user count in this review.
- [Rewind](https://github.com/Zkbeyer/Rewind) documents Spotify OAuth, React, Node, listening history and summaries. Repository links avoid depending on a working public OAuth demo.
- Unreleased private work stays out of the public index. The three leading studies cover deployed product development, team GIS work and hosting. The remaining public projects demonstrate backend reliability, scheduled processing and API integration.
