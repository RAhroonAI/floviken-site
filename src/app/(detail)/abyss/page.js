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
        At 1,203 metres below the surface of the North Pacific, two white shapes drift across the screen. Look closely and you can trace the outline of a nearly transparent comb jelly around them.
      </p>
      <p style={paragraph}>
        The dive team saw it too. They collected a specimen and flagged it as potentially new to science. Following that sighting from <a style={link} href={observatory + "#frame/8-80"}>frame 80</a> to the <a style={link} href="https://n2t.net/ark:/65665/375d2827d-c449-4928-90e4-6efd834951b8">Smithsonian collection</a> gave me a way to test an idea. Could AI help us notice other animals hiding in old dive footage?
      </p>
      <h2 style={{ ...label, marginTop: '2rem' }}>Abstract</h2>
      <p style={paragraph}>
        Abyss brings together 1,037 archived images from two NOAA Ocean Exploration dives, video clips, sensor readings and expedition logs. The first experiment asks whether reviewing images with strong contrast near the centre helps us find more animals.
      </p>
      <p style={paragraph}>
        From 698 eligible images, I compared 20 selected for detail with 20 chosen at random. An AI assistant judged an animal clearly visible in 15 of the 20 selected images and 13 of the 20 random images. Two camera test charts also scored highly. That small difference could be chance. The next test needs independent reviewers and another dive.
      </p>
      <p style={paragraph}>
        You can repeat the test in the observatory. Try spotting an animal before you read the dive notes, then see what the crew recorded at that moment.
      </p>
      <p style={small}>
        Independent pilot using <a style={link} href="https://www.ncei.noaa.gov/waf/okeanos-rov-cruises/ex2503/">NOAA expedition EX2503</a>. The search uses archived footage. Live monitoring is a future goal. Abyss has not confirmed a new species.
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
