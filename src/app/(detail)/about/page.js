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
          I&apos;m Richard Ahroon, a board certified internist and hospitalist based in Karlstad, Sweden, with an active part-time clinical practice in the US. Dual US and Swedish citizen, trained in biomedical engineering before medicine.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          My daily work is inpatient hospital medicine: admissions, cross cover, ICU co management, point of care ultrasound, the full arc of an acute care stay.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          Floviken.se is where I build experiments at the intersection of medicine, AI, and bioengineering. The tools have reached a point where a physician can take an idea, write the code, put coding agents to work, and build a working experiment, whether that&apos;s an EMR workflow or a simulator for red blood cell metabolism. It&apos;s a fascinating space, and I&apos;m having a lot of fun in it.
        </p>
        <p style={{ margin: '0 0 1rem 0' }}>
          Each room is one idea, built small and put in front of the work it&apos;s meant to support. If it holds up it stays live. If it doesn&apos;t, it gets closed. The status on each card says which.
        </p>
        <p style={{ margin: 0 }}>
          Personal work on personal time, not used in patient care, views my own.
        </p>
      </div>

      <ClosingTile slug="about" />
      <BackLink />
    </article>
  );
}
