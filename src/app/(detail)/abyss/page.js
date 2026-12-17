import { tileMetadata, tiles } from "@/app/_components/tile-data";
import { ClosingTile, BackLink } from "@/app/_components/ActionTile";

export const metadata = tileMetadata("abyss", {
  description: "Can AI help us spot overlooked animals in deep-sea footage? An archive study using two NOAA dives in the North Pacific.",
});

const observatory = tiles.abyss.href;
const label = {
  font: '0.75rem/1.5 "Inter", -apple-system, sans-serif',
  letterSpacing: '0.15em', color: '#596d6d', textTransform: 'uppercase',
  marginBottom: '0.5rem',
};
const paragraph = { margin: '0 0 1rem' };
const link = { color: '#215957', textDecoration: 'underline', textUnderlineOffset: '4px' };
const small = { font: '0.875rem/1.65 "Inter", -apple-system, sans-serif', color: '#555b59' };

export default function Abyss() {
  return (
    <article style={{ font: '1.0625rem/1.75 Georgia, serif', color: '#3a3a3a' }}>
      <p style={label}>Abyss · Exploration</p>
      <h1 style={{ font: '1.75rem/1.4 Georgia, serif', color: '#2a2a2a', marginBottom: '1.5rem' }}>
        What did the camera see that we missed?
      </h1>
      <p style={paragraph}>
        I built Abyss to see whether AI can help us spot animals we might have missed in deep-sea footage. Could one of them be a species new to science?
      </p>
      <p style={paragraph}>
        Take a look at <a style={link} href={observatory + "#frame/8-80"}>frame 80</a>. At first, you might see just two white shapes floating in the dark. Look closely and you can trace the outline of a single animal around them. It’s a nearly transparent comb jelly.
      </p>
      <p style={paragraph}>
        The NOAA dive team spotted this jelly 1,203 metres below the surface of the North Pacific. They collected a specimen and flagged it as a possible new species. The <a style={link} href="https://n2t.net/ark:/65665/375d2827d-c449-4928-90e4-6efd834951b8">Smithsonian record</a> lists it as a comb jelly without a species name. Whether it’s new to science is still an open question.
      </p>
      <h2 style={{ ...label, marginTop: '2rem' }}>Abstract</h2>
      <p style={paragraph}>
        When you have hundreds of dive photos and time to look at just 20, how do you choose?
      </p>
      <p style={paragraph}>
        I tested a simple filter on photos from <a style={link} href="https://www.ncei.noaa.gov/waf/okeanos-rov-cruises/ex2503/">two NOAA dives</a>. It picked 20 photos with sharp edges near the centre of the image. I mixed those with 20 photos chosen at random. An AI assistant then reviewed all 40 for clearly visible animals.
      </p>
      <p style={paragraph}>
        The AI reported seeing animals in <strong>15 of 20</strong> filtered photos and <strong>13 of 20</strong> randomly chosen photos. That small difference could be due to chance. The filter also picked two camera test charts. They have sharp edges too.
      </p>
      <p style={paragraph}>
        <a style={link} href={observatory + "#test"}>Rate the same 40 photos</a> and compare your results with the AI’s.
      </p>
      <p style={small}>
        Abyss currently uses archived footage. Next, I’d like to repeat the test with independent reviewers on a different dive. My longer-term goal is to monitor live underwater cameras.
      </p>
      <div style={{ ...small, display: 'flex', flexWrap: 'wrap', gap: '10px 24px', marginTop: '1.25rem' }}>
        <a style={link} href={observatory + "film.mp4"}>Watch the 36-second film</a>
        <a style={link} href={observatory + "#methods"}>Read the methods</a>
      </div>
      <ClosingTile slug="abyss" />
      <BackLink />
    </article>
  );
}
