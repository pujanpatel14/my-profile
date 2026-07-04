import { education, experience } from "../data/content";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          exhibit="C"
          title="Chain of custody"
          description="A record of who held what responsibility, and when."
        />

        <div className="relative pl-8 md:pl-10">
          <span className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-accent/60 via-line to-transparent" />

          {experience.map((item, i) => (
            <Reveal key={item.id} delay={i * 80} className="relative pb-12 last:pb-0">
              <span
                className={`absolute -left-8 md:-left-10 top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-bg ${
                  item.current ? "bg-accent" : "bg-ink-faint"
                }`}
              />
              <div className="border border-line bg-bg-panel rounded-xl p-6 md:p-7">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-accent">{item.period}</span>
                  {item.current && (
                    <span className="font-mono text-[10px] tracking-wide text-accent border border-accent/30 bg-accent/10 rounded-full px-2 py-0.5">
                      ACTIVE
                    </span>
                  )}
                </div>
                <h3 className="font-display font-semibold text-ink text-lg mb-1">{item.role}</h3>
                <p className="font-mono text-[13px] text-ink-muted mb-4">
                  {item.org} · {item.location}
                </p>
                <ul className="space-y-2">
                  {item.points.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-ink-muted text-[14px] leading-relaxed">
                      <span className="text-accent mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16">
          <h3 className="font-mono text-[11px] tracking-[0.15em] text-ink-faint mb-5">EDUCATION RECORD</h3>
          <div className="grid md:grid-cols-2 gap-5">
            {education.map((ed, i) => (
              <Reveal key={ed.id} delay={i * 80}>
                <div className="border border-line rounded-xl p-6 bg-bg-elevated h-full">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-accent">{ed.period}</span>
                  </div>
                  <h4 className="font-display font-semibold text-ink text-[15px] mb-1">{ed.degree}</h4>
                  <p className="text-ink-muted text-sm mb-3">{ed.school}</p>
                  <p className="font-mono text-[12px] text-ink-faint">{ed.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
