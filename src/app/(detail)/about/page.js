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
          I&apos;m Richard Ahroon, a board certified internist and hospitalist based in Karlstad, Sweden, with an active part time clinical practice in the United States. I&apos;m a dual Swedish and U.S. citizen and trained in bioengineering before medicine.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          For the past 13 years, my clinical work has centered on acute inpatient medicine: admissions, cross cover, ICU co management, point of care ultrasound, multidisciplinary decision making, and the full arc of an acute hospital stay.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          Floviken is an independent laboratory where I explore how AI, biomedical data, and software can support real clinical work. The projects begin with problems I encounter or questions that interest me as a physician. They range from information lost across an EHR workflow to evidence retrieval, clinical decision support, and models of human physiology.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          I build these projects to understand where new technology can genuinely help clinicians, where it cannot, and how medical judgment, evidence, and patient safety should remain central as these tools develop.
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
