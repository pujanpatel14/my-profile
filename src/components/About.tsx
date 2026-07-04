import { profile, quickFacts } from "../data/content";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          exhibit="A"
          title="Subject profile"
          description="Who this file is about, and where the focus currently sits."
        />

        <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 md:gap-14">
          <Reveal delay={80}>
            <div className="space-y-5 text-ink-muted text-[15px] md:text-base leading-[1.85]">
              <p>{profile.summary}</p>
              <p>
                Recently ranked <span className="text-ink">3rd at The AI Armory Bootcamp</span>,
                focused on agentic AI for VAPT and malware analysis — building prompt-driven
                workflows that simulate attack scenarios and speed up investigation work.
              </p>
              <p>
                Prior to security, spent time as a full-stack developer, which still shapes how
                findings get communicated: clearly, with reproduction steps and context an
                engineering team can act on immediately.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {profile.focusAreas.map((area) => (
                <span
                  key={area}
                  className="font-mono text-xs text-accent border border-accent/25 bg-accent/[0.06] rounded px-3 py-1.5"
                >
                  {area}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="border border-line bg-bg-panel rounded-xl p-6 md:p-7 shadow-panel">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] tracking-[0.15em] text-ink-faint">
                  QUICK FACTS
                </span>
                <span className="h-2 w-2 rounded-full bg-accent" />
              </div>
              <dl className="space-y-5">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <dt className="font-mono text-[11px] text-ink-faint uppercase tracking-wide mb-1">
                      {fact.label}
                    </dt>
                    <dd className="text-ink text-sm font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
