import { categoryColor, projects } from "../data/content";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Chip from "./ui/Chip";
import Reveal from "./ui/Reveal";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-bg-panel/40 border-y border-line">
      <Container>
        <SectionHeading
          exhibit="D"
          title="Case files"
          description="Hands-on labs and builds — presented as the security team would see them: purpose, actions taken, and tools used."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 60}>
              <article className="h-full flex flex-col border border-line bg-bg-elevated rounded-xl p-6 md:p-7 transition-colors hover:border-accent/30">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] text-ink-faint tracking-wide">
                    {project.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] tracking-wide rounded-full border px-2.5 py-1 ${categoryColor[project.category]}`}
                  >
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-ink text-[17px] mb-2 text-balance">
                  {project.title}
                </h3>
                <p className="text-ink-muted text-[14px] leading-relaxed mb-4">{project.purpose}</p>

                <ul className="space-y-2 mb-5">
                  {project.points.map((point, idx) => (
                    <li key={idx} className="flex gap-2.5 text-ink-muted text-[13.5px] leading-relaxed">
                      <span className="text-accent mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-line">
                  {project.stack.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          {/* Tasteful placeholder for what's next, clearly labelled — no fake repo links */}
          <Reveal delay={projects.length * 60}>
            <div className="h-full flex flex-col items-start justify-center border border-dashed border-line rounded-xl p-6 md:p-7 text-ink-faint">
              <span className="font-mono text-[11px] tracking-wide mb-2">CASE-06</span>
              <p className="text-sm leading-relaxed">
                Next write-up in progress — detailed case studies with methodology and evidence
                will be added here as engagements wrap up.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
