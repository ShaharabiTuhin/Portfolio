import Section from "./Section";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <Section id="about" title="About me">
      <Reveal>
        <div className="glass max-w-3xl p-6 sm:p-8">
          <p className="text-base leading-relaxed sm:text-lg" style={{ color: "var(--text)" }}>{profile.about}</p>
          <p className="tx-2 mt-4">
            Recently expanded my knowledge of garments-factory IT, including networking, PABX, CCTV,
            biometric attendance, ERP/CAD support, Active Directory, cybersecurity, backup, and IT operations.
          </p>
          <p className="tx-2 mt-4">
            Two papers published at IEEE QPAIN 2026. BSc in Computer Science and Engineering at
            International Islamic University Chittagong, graduating December 2026.
          </p>
          <p className="tx-3 mt-4 text-sm">📍 {profile.location} · ✉️ {profile.email}</p>
        </div>
      </Reveal>
    </Section>
  );
}
