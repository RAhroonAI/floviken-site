import { tileMetadata, tiles } from "@/app/_components/tile-data";
import { ClosingTile, BackLink } from "@/app/_components/ActionTile";

export const metadata = tileMetadata("abyss", {
  description: "ABYSS uses AI to compare deep-sea video with photographs from other dives, searching for animals that scientists have yet to identify.",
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
      <h1>Searching the deep sea for species new to science</h1>
      <p>I built ABYSS to search for an animal before we know its name. AI compares video from one dive with photographs from others, looking for sightings that might be years apart.</p>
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
          <figcaption><span>AI match · 2023</span>Off Kodiak, Alaska · Dive 01</figcaption>
        </figure>
      </div>
      <p className="source">Footage and photograph courtesy of NOAA Ocean Exploration.</p>
      <h2 style={{ marginTop: '1.65rem' }}>One photograph kept coming back</h2>
      <p>For 40 seconds, the AI sampled the comb jelly video once a second. Each time, it ranked the same photograph from Alaska first among 484 images. Both animals have curved bands along a transparent body.</p>
      <p className="study">NOAA collected the comb jelly in 2025. The <a className="textLink" href="https://n2t.net/ark:/65665/375d2827d-c449-4928-90e4-6efd834951b8">Smithsonian catalogue</a> lists it without a species name. Whether the two animals belong to the same species remains unresolved.</p>
      <div className="actions">
        <a className="primary" href={observatory + "#video/80/27"}>View the AI analysis →</a>
        <a className="textLink" href={observatory + "film.mp4"}>Watch the short film</a>
      </div>
      <section className="section">
        <p className="overline">How the search works</p>
        <dl>
          <div><dt>Scan</dt><dd>ABYSS takes one frame per second from recorded dives.</dd></div>
          <div><dt>Compare</dt><dd>A vision model called DINOv2 compares shapes and textures across dives, even when the animals have no labels.</dd></div>
          <div><dt>Follow up</dt><dd>I check recurring matches against the footage, dive logs and museum records. A taxonomist would need to establish whether a species is new.</dd></div>
        </dl>
      </section>
      <section>
        <p className="overline">Project abstract</p>
        <h2>The first video search</h2>
        <p>ABYSS analyzed 11 minutes and 16 seconds of footage from eight selected encounters. It compared 676 frames with photographs from two other dives. The search shows how often a visual match persists as the camera moves.</p>
        <p className="study">The dive teams had already spotted these animals. The project currently uses archived footage. The next step is to test how well it finds overlooked animals in an unedited dive.</p>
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
