import { useState, type FormEvent, type ReactNode } from "react";
import { profile } from "../data/content";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-bg-panel/40 border-y border-line">
      <Container>
        <SectionHeading
          exhibit="F"
          title="Open a case"
          description="For analyst roles, VAPT engagements, or a second pair of eyes on a security problem."
        />

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 md:gap-14">
          <Reveal>
            <div className="space-y-4">
              <ContactRow label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactRow label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} />
              <ContactRow label="LinkedIn" value="in/pujanpatel14" href={profile.linkedin} external />
              <ContactRow label="GitHub" value="pujanpatel14" href={profile.github} external />
              <ContactRow label="Location" value={profile.location} />

              <a
                href={profile.resumeFile}
                download
                className="inline-flex mt-4 items-center gap-2 font-mono text-sm border border-accent/40 text-accent rounded-md px-5 py-3 transition-colors hover:bg-accent hover:text-bg"
              >
                Download full resume (PDF)
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Field label="Name">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input"
                  placeholder="Your name"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="you@company.com"
                />
              </Field>
              <Field label="Message">
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="input min-h-[130px] resize-y"
                  placeholder="What are you looking to discuss?"
                />
              </Field>
              <button
                type="submit"
                className="self-start font-mono text-sm font-medium bg-accent text-bg rounded-md px-5 py-3 mt-2 transition-transform hover:-translate-y-0.5"
              >
                Send via email
              </button>
              <p className="font-mono text-[11px] text-ink-faint">
                Opens your email app with this pre-filled — nothing is stored on this site.
              </p>
            </form>
          </Reveal>
        </div>
      </Container>

      <style>{`
        .input {
          background: #181C23;
          border: 1px solid rgba(231,229,224,0.09);
          border-radius: 8px;
          padding: 0.7rem 0.9rem;
          color: #E7E5E0;
          font-size: 0.9rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s;
        }
        .input:focus { border-color: rgba(227,162,60,0.5); }
        .input::placeholder { color: #5B6169; }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] tracking-wide text-ink-faint uppercase">{label}</span>
      {children}
    </label>
  );
}

function ContactRow({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-center justify-between border border-line bg-bg-elevated rounded-lg px-4 py-3 transition-colors hover:border-accent/30">
      <span className="font-mono text-[11px] text-ink-faint uppercase tracking-wide">{label}</span>
      <span className="text-ink text-sm">{value}</span>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      {content}
    </a>
  );
}
