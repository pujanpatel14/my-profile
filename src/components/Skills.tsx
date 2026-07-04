import { skillCategories } from "../data/content";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Chip from "./ui/Chip";
import Reveal from "./ui/Reveal";

export default function Skills() {
  return (
    <section id="toolkit" className="py-24 md:py-32 bg-bg-panel/40 border-y border-line">
      <Container>
        <SectionHeading
          exhibit="B"
          title="Toolkit"
          description="Grouped by discipline — the tools and concepts used day to day, not a keyword dump."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 60}>
              <div className="h-full border border-line bg-bg-elevated rounded-xl p-6 transition-colors hover:border-accent/30">
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="font-display font-semibold text-ink text-[15px]">{cat.title}</h3>
                  <span className="font-mono text-[10px] text-ink-faint tracking-wide">{cat.note}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <Chip key={skill}>{skill}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
