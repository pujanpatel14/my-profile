import { nav, profile } from "../data/content";
import Container from "./ui/Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-mono text-xs text-ink-faint">
          <span className="text-accent">STATUS: OPEN</span> · {profile.name} · Ahmedabad, India
        </div>

        <ul className="flex flex-wrap items-center gap-5">
          {nav.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="font-mono text-xs text-ink-muted hover:text-accent">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="font-mono text-xs text-ink-faint">© {year} — built from scratch</div>
      </Container>
    </footer>
  );
}
