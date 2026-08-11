import { tileMetadata } from "@/app/_components/tile-data";
import { ClosingTile, BackLink } from "@/app/_components/ActionTile";

export const metadata = tileMetadata("about");

export default function About() {
  return (
    <article>
      <h1 style={{
        fontFamily: '"Georgia", serif',
        fontSize: '2rem',
        fontWeight: 400,
        color: '#2a2a2a',
        marginTop: 0,
        marginBottom: '2rem',
      }}>
        About
      </h1>

      <div style={{
        fontFamily: '"Georgia", "Times New Roman", serif',
        fontSize: '1.0625rem',
        lineHeight: '1.7',
        color: '#3a3a3a',
      }}>
        <p style={{ margin: '0 0 1rem 0' }}>
          I&apos;m Richard Ahroon, a board certified internist and hospitalist based in Karlstad, Sweden, with an active part time clinical practice in the United States. I&apos;m a dual U.S. and Swedish citizen and trained in bioengineering before medicine.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          My daily work is inpatient hospital medicine: admissions, cross cover, ICU co management, point of care ultrasound, and the full arc of an acute care stay.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          Floviken is where I build experiments at the intersection of medicine, AI, and bioengineering. The projects start with problems I encounter or questions that interest me as a physician, from EMR workflows and clinical decision support to models of human physiology. I use them to explore where new technology can genuinely help clinicians, where it cannot, and how medical judgment and evidence should remain central as these tools develop.
        </p>
        <p style={{ margin: 0 }}>
          Personal work on personal time. Not used in patient care. Views my own.
        </p>
      </div>

      <ClosingTile slug="about" />
      <BackLink />
    </article>
  );
}
