import { tileMetadata, tiles } from "@/app/_components/tile-data";
import { ClosingTile, BackLink } from "@/app/_components/ActionTile";

export const metadata = tileMetadata("abyss", {
  description: "ABYSS uses AI to search deep-sea footage for animals that scientists have yet to identify. Explore the original dives and compare sightings years apart.",
});

const observatory = tiles.abyss.href;
const styles = `
.abyss {font:1.08rem/1.65 Georgia,serif;color:#304046}
.abyss h1,.abyss h2,.abyss p {margin:0}
.abyss h1,.abyss h2 {font-family:Georgia,serif;font-weight:400;color:#112e39;letter-spacing:-.03em;text-wrap:balance}
.abyss h1 {font-size:clamp(2rem,5vw,2.7rem);line-height:1.12;margin:.6rem 0 1.15rem}
.abyss h2 {font-size:clamp(1.42rem,3.8vw,1.8rem);line-height:1.25;margin:.55rem 0 .85rem}
.abyss .overline,.abyss .actions,.abyss figcaption,.abyss .source,.abyss dl {font-family:"Inter",-apple-system,BlinkMacSystemFont,sans-serif}
.abyss .overline {font-size:.75rem;line-height:1.5;text-transform:uppercase;letter-spacing:.15em;color:#446766}
.abyss .pairing {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;background:#1a3b4a;border-radius:14px;overflow:hidden;margin:1.5rem 0 .55rem}
.abyss figure {margin:0;background:#0b2232;min-width:0}
.abyss .pairing video,.abyss .pairing img {display:block;width:100%;height:auto;aspect-ratio:1.44;object-fit:cover;background:#041329}
.abyss .pairing video {object-position:58% center}
.abyss figcaption {color:#dae9ee;font-size:.81rem;line-height:1.45;padding:13px 15px}
.abyss figcaption span {font-size:.7rem;display:block;color:#9be6d6;text-transform:uppercase;letter-spacing:.1em;margin-bottom:3px}
.abyss .source {font-size:.78rem;color:#596667;line-height:1.5}
.abyss .actions {display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin:1.4rem 0 2.3rem;font-size:.94rem}
.abyss .textLink {color:#1b585a;text-decoration:underline;text-underline-offset:4px}
.abyss .primary {background:#164a4c;color:white;border-radius:9px;padding:12px 18px;text-decoration:none}
.abyss .primary:hover {background:#0b3536}
.abyss .section {border-top:1px solid #d6d7ce;padding-top:1.55rem;margin-top:1.65rem}
.abyss dl {margin:1rem 0 1.45rem;font-size:.95rem;line-height:1.55}
.abyss dl div {display:grid;grid-template-columns:6.25rem 1fr;gap:10px;padding:12px 0;border-bottom:1px solid #dedfd9}
.abyss dt {font-weight:550;color:#215755}
.abyss dd {margin:0}
.abyss .study {margin-top:1rem}
@media (max-width:530px) {
 .abyss .pairing {grid-template-columns:1fr}
 .abyss .pairing video,.abyss .pairing img {aspect-ratio:16/9;object-fit:contain}
 .abyss figcaption {display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;padding:9px 13px}
 .abyss figcaption span {margin:0}
 .abyss dl div {grid-template-columns:1fr;gap:4px}
 .abyss .actions {gap:12px 18px;font-size:.9rem}
}
`;

export default function Abyss() {
  return (
    <article className="abyss">
      <style>{styles}</style>
      <p className="overline">Abyss · Deep-sea observatory</p>
      <h1>A second look at the deep sea</h1>
      <p>Scientists have recorded thousands of hours of deep-sea video. We’re using AI to look again for life that may have gone unidentified.</p>
      <div className="actions">
        <a className="primary" href={observatory}>Explore the observatory</a>
        <a className="textLink" href={observatory + "film.mp4"}>Watch the short film</a>
      </div>
      <section>
        <h2>Two dives, two years apart</h2>
        <div className="pairing">
          <figure>
            <video controls playsInline muted preload="metadata" poster={observatory + "moments/comb-jelly.jpg"} src={observatory + "moments/comb-jelly.mp4"} aria-label="Forty seconds of NOAA video showing a transparent comb jelly">
              <a href={observatory + "moments/comb-jelly.mp4"}>Comb jelly footage</a>
            </video>
            <figcaption><span>Video · 2025</span>North Pacific · Dive 08</figcaption>
          </figure>
          <figure>
            <a href={observatory + "#frame/1-206"}>
              <img src={observatory + "d1/f206.jpg"} alt="Two lobes and curved bands on a transparent animal off Kodiak, Alaska" />
            </a>
            <figcaption><span>Closest photo · 2023</span>Off Kodiak, Alaska · Dive 01</figcaption>
          </figure>
        </div>
        <p className="source">Video and photograph courtesy of NOAA Ocean Exploration.</p>
        <p className="study">ABYSS compared 40 frames of this comb jelly, one per second, with 484 photos from other dives. All 40 pointed to the same photo from Alaska.</p>
        <p className="study">NOAA collected the comb jelly in 2025. The <a className="textLink" href="https://n2t.net/ark:/65665/375d2827d-c449-4928-90e4-6efd834951b8">Smithsonian catalogue</a> still leaves its species unnamed. The two animals look alike, but we don’t yet know if they’re the same species.</p>
        <p className="study"><a className="textLink" href={observatory + "#video/80/27"}>See the comparison second by second</a></p>
      </section>
      <section className="section">
        <h2>How the search works</h2>
        <dl>
          <div><dt>Scan</dt><dd>AI scans recorded dives for details as faint as the outline of a transparent animal.</dd></div>
          <div><dt>Compare</dt><dd>ABYSS compares shapes and textures across dives, even when the animals have no labels.</dd></div>
          <div><dt>Check</dt><dd>We check dive logs and museum records. It takes a specialist to establish whether a species is new.</dd></div>
        </dl>
        <p>Explore eight NOAA clips from the North Pacific, including three sightings the dive team flagged for further study.</p>
        <div className="actions">
          <a className="textLink" href={observatory + "#leads"}>Unresolved sightings</a>
          <a className="textLink" href={observatory + "#methods"}>Methods and sources</a>
        </div>
      </section>
      <ClosingTile slug="abyss" />
      <BackLink />
    </article>
  );
}
