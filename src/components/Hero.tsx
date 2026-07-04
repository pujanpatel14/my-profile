import { profile } from "../data/content";
import Container from "./ui/Container";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* ambient glow, kept subtle and off to one side */}
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-accent/[0.07] blur-[100px] pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(231,229,224,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(231,229,224,0.025) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          {/* document header strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.15em] text-ink-muted mb-8 border border-line rounded-md px-4 py-2.5 w-fit">
            <span className="text-accent">FILE // SECURITY-ANALYST-INTAKE</span>
            <span className="hidden sm:inline text-line">|</span>
            <span className="hidden sm:inline">{profile.location.toUpperCase()}</span>
            <span className="hidden sm:inline text-line">|</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              STATUS: {profile.availability.toUpperCase()}
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(2.6rem,7vw,4.5rem)] leading-[1.05] text-ink text-balance">
            {profile.name}
          </h1>

          <p className="mt-3 font-mono text-accent text-base md:text-lg tracking-wide">
            {profile.role} <span className="text-ink-faint">/</span> {profile.subRole}
          </p>

          <p className="mt-6 text-ink-muted text-base md:text-lg leading-relaxed max-w-xl text-balance">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 font-mono text-sm font-medium bg-accent text-bg rounded-md px-5 py-3 transition-transform hover:-translate-y-0.5"
            >
              View case files
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 font-mono text-sm border border-line text-ink rounded-md px-5 py-3 transition-colors hover:border-accent/50 hover:text-accent"
            >
              Download resume
            </a>
            <div className="flex items-center gap-4 ml-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-ink-muted hover:text-accent transition-colors"
              >
                <GithubIcon />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-ink-muted hover:text-accent transition-colors"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="text-ink-muted hover:text-accent transition-colors"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.74.4-1.26.72-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.11 20.45H3.56V9h3.55v11.45Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
