import { certifications } from "../data/content";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Certifications() {
  return (
    <section id="credentials" className="py-24 md:py-32">
      <Container>
        <SectionHeading exhibit="E" title="Credentials" description="Verified training and standing." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={i * 50}>
              <div className="h-full border border-line bg-bg-panel rounded-xl p-5 transition-colors hover:border-accent/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] text-accent tracking-wide">{cert.issuer}</span>
                  {cert.year && (
                    <span className="font-mono text-[11px] text-ink-faint">{cert.year}</span>
                  )}
                </div>
                <h3 className="font-display font-medium text-ink text-[14.5px] leading-snug mb-2">
                  {cert.name}
                </h3>
                {cert.note && (
                  <p className="text-ink-muted text-[13px] leading-relaxed">{cert.note}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
