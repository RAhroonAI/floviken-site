import { tileMetadata, tiles } from "@/app/_components/tile-data";
import { ClosingTile, BackLink } from "@/app/_components/ActionTile";

export const metadata = tileMetadata("abyss", {
  description: "Could a species new to science already be on camera? Compare real deep-sea sightings with AI and follow the evidence from three NOAA dives.",
});

const observatory = tiles.abyss.href;
const label = {
  font: '0.75rem/1.5 "Inter", -apple-system, sans-serif',
  letterSpacing: '0.15em', color: '#496766', textTransform: 'uppercase',
  marginBottom: '0.5rem',
};
const paragraph = { margin: '0 0 1rem' };
const link = { color: '#215957', textDecoration: 'underline', textUnderlineOffset: '4px' };
const small = { font: '0.875rem/1.65 "Inter", -apple-system, sans-serif', color: '#505958' };
const styles = `
.abyss-demo {margin:1.55rem 0 .6rem;border-radius:16px;background:#0b2132;color:#fff;overflow:hidden;font:15px/1.55 -apple-system,BlinkMacSystemFont,"Inter",sans-serif}
.abyss-demo .switch {position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding-top:6px}
.abyss-demo input {position:absolute;width:1px;height:1px;left:8px;top:8px;opacity:0}
.abyss-demo label {font-size:14px;color:#c7dbe3;text-align:center;padding:12px 0;cursor:pointer;border-bottom:2px solid transparent}
.abyss-demo label:hover,.abyss-demo input:checked+label {color:#8bf1da;border-color:#8bf1da}
.abyss-demo input:focus-visible+label {outline:2px solid #fff;outline-offset:-4px}
.abyss-demo figure {grid-column:1/-1;display:none;margin:0}
#abyss-one:checked~.first-view,#abyss-two:checked~.match-view,#abyss-three:checked~.notes-view {display:block}
.abyss-demo img {display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
.abyss-demo img.first-shot {object-position:72% 50%}
.abyss-demo figcaption {padding:17px 21px;color:#deebee}
.abyss-demo b {display:block;font-weight:500;letter-spacing:.065em;color:#91ecd9;font-size:12px;text-transform:uppercase;margin-bottom:7px}
.abyss-demo a {color:#91ecd9;text-underline-offset:3px;text-decoration:underline}
.abyss-demo .notes-view img {width:50%;object-fit:cover;aspect-ratio:1.4}
.abyss-actions {display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center;margin:1.15rem 0 2.4rem;font:15px/1.4 -apple-system,BlinkMacSystemFont,"Inter",sans-serif}
.abyss-primary {padding:13px 20px;border-radius:9px;color:white;background:#15494b;text-decoration:none}
.abyss-primary:hover {background:#0b3536}
.abyss-story {border-top:1px solid #d6d7ce;padding:16px 0}
.abyss-story summary {cursor:pointer;list-style:none;display:flex;align-items:center;gap:16px;line-height:1.3}
.abyss-story summary::-webkit-details-marker {display:none}
.abyss-story summary::after {content:"+";font:24px/1 Georgia;color:#215957;margin-left:auto}
.abyss-story[open] summary::after {content:"−"}
.abyss-story summary img {width:25%;aspect-ratio:1.55;object-fit:cover;border-radius:8px}
.abyss-story summary small {display:block;color:#546d6b;font:12px/1.5 -apple-system,BlinkMacSystemFont,"Inter",sans-serif;margin-bottom:4px}
.abyss-story p {margin:1rem 0 0}
@media (max-width:500px){
.abyss-demo label {font-size:13px}
.abyss-demo figure>a img {aspect-ratio:1.5}
.abyss-demo figcaption {padding:15px 16px}
.abyss-actions {font-size:14px;gap:12px 16px}
.abyss-primary {padding:13px 15px}
.abyss-story summary {gap:10px;font-size:16px}
}
`;

function DiveViewer() {
  return (
    <div className="abyss-demo">
      <div className="switch" role="radiogroup" aria-label="Investigate a comb jelly">
        <input id="abyss-one" name="abyss-view" type="radio" defaultChecked />
        <label htmlFor="abyss-one">Dive photo</label>
        <input id="abyss-two" name="abyss-view" type="radio" />
        <label htmlFor="abyss-two">AI match</label>
        <input id="abyss-three" name="abyss-view" type="radio" />
        <label htmlFor="abyss-three">The evidence</label>
        <figure className="first-view">
          <a href={observatory + "#frame/8-80"}>
            <img className="first-shot" src={observatory + "f80.jpg"} alt="Two white shapes inside the faint outline of a comb jelly" />
          </a>
          <figcaption>
            <b>North Pacific · 1,203 m · April 2025</b>
            Start with the two white shapes. Can you trace the outline of a single animal around them? Choose <em>AI match</em> to see what turned up on another dive.
          </figcaption>
        </figure>
        <figure className="match-view">
          <a href={observatory + "#frame/1-206"}>
            <img src={observatory + "d1/f206.jpg"} alt="A translucent body with a dark tip and two lobes in the water off Alaska" />
          </a>
          <figcaption>
            <b>Off Kodiak, Alaska · 302 m · July 2023</b>
            This was the AI’s closest match from a different dive. Follow the bright curves to the two lobes at the bottom. What looks different inside?
          </figcaption>
        </figure>
        <figure className="notes-view">
          <div style={{ display: "flex" }}>
            <img className="first-shot" src={observatory + "f80.jpg"} alt="Comb jelly in 2025" />
            <img src={observatory + "d1/f206.jpg"} alt="The 2023 comparison" />
          </div>
          <figcaption>
            <b>Open question · The comb jelly</b>
            NOAA scientists collected the animal on the left and flagged it as a possible new species. The <a href="https://n2t.net/ark:/65665/375d2827d-c449-4928-90e4-6efd834951b8">Smithsonian record</a> lists it as a comb jelly without a species name.
            <br /><br />
            The two animals have similar outlines. That alone can’t tell us whether they’re related or whether either is new to science.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

export default function Abyss() {
  return (
    <article style={{ font: '1.0625rem/1.72 Georgia, serif', color: '#333b3b' }}>
      <style>{styles}</style>
      <p style={label}>Abyss · Exploration</p>
      <h1 style={{ font: 'clamp(2rem, 5vw, 2.6rem)/1.14 Georgia, serif', letterSpacing: '-.025em', color: '#142f37', marginBottom: '1.2rem' }}>
        What if a species new to science is already on camera?
      </h1>
      <p style={paragraph}>
        I built Abyss to search old deep-sea dives for animals we still can’t put a name to. I’m using AI to see if something filmed for a few seconds on one dive turns up again somewhere else.
      </p>
      <DiveViewer />
      <p style={{ ...small, fontSize: '0.78rem' }}>Images courtesy of NOAA Ocean Exploration · Dives EX2503 and EX2304</p>
      <div className="abyss-actions">
        <a className="abyss-primary" href={observatory + "#search/8-80"}>Try the AI search →</a>
        <a style={link} href={observatory + "film.mp4"}>Watch the 36s film</a>
      </div>
      <h2 style={label}>Two more encounters</h2>
      <details className="abyss-story">
        <summary>
          <img src={observatory + "f210.jpg"} loading="lazy" alt="" />
          <span><small>699 m · Open question</small>What’s curled up in the dark?</span>
        </summary>
        <p>Those feathery branches are part of a colony called a siphonophore. The dive team wondered whether it might be an undescribed species of <em>Apolemia</em>. They didn’t collect a specimen. A clearer view of those repeating branches on another dive could help.</p>
        <p><a style={link} href={observatory + "#frame/8-210"}>Watch the encounter</a> · <a style={link} href={observatory + "#search/8-210"}>Look for a match</a></p>
      </details>
      <details className="abyss-story" style={{borderBottom:'1px solid #d6d7ce'}}>
        <summary>
          <img src={observatory + "f235.jpg"} loading="lazy" alt="" />
          <span><small>703 m · Identified</small>The squid that already had a name</span>
        </summary>
        <p>The team thought this glass squid might be new to science. They collected it, and the sample number led me to a <a style={link} href="https://n2t.net/ark:/65665/3d81a351f-defb-4e35-a5d8-87f481bf58c7">museum record</a>. It’s <em>Sandalops melancholicus</em>, a species described in 1906.</p>
        <p><a style={link} href={observatory + "#frame/8-235"}>Follow the specimen from dive to museum →</a></p>
      </details>
      <h2 style={{ ...label, marginTop: '2.25rem' }}>Abstract</h2>
      <p style={paragraph}>
        Abyss brings together 1,273 photos from three NOAA dives in the North Pacific. A computer vision model called DINOv2 compares 815 of them, all taken by the main camera at depths of at least 100 metres. You can search for a lookalike or <a style={link} href={observatory + "#unusual"}>review the images that stand out most</a>.
      </p>
      <p style={paragraph}>
        One of the strangest images turned out to be a camera test chart. That’s why I check the dive footage, the scientists’ notes and museum records before treating a match as a lead. Confirming a new species takes a specialist.
      </p>
      <details className="abyss-story">
        <summary>How did the first experiment go?</summary>
        <p>Before trying AI image search, I tested a simpler idea on two dives. Would looking for sharp edges near the centre of a photo help me find more animals?</p>
        <p>I mixed 20 photos chosen by that filter with 20 chosen at random. An AI assistant saw clear signs of animals in 15 of the filtered photos and 13 of the random ones. The difference could easily be down to chance.</p>
        <p><a style={link} href={observatory + "#test"}>Try the same 40 photos →</a></p>
      </details>
      <p style={small}>Today the search uses recorded dives. My next step is to test it on a fresh dive with independent reviewers. Eventually I’d like to watch live underwater cameras for fleeting sightings like these.</p>
      <div className="abyss-actions">
        <a style={link} href={observatory + "#methods"}>Methods and sources</a>
        <a style={link} href={observatory + "#archive"}>Browse the archive</a>
      </div>
      <ClosingTile slug="abyss" />
      <BackLink />
    </article>
  );
}
