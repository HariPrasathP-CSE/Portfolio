import { Github, Linkedin, Mail } from 'lucide-react';
import Container from './Container';
import { portfolioData } from '../data/portfolio';

export default function Footer() {
  const { personal, navigation } = portfolioData;
  const year = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <footer className="border-t border-border bg-canvas/90 py-10">
      <Container className="space-y-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-accent/35 bg-accent/10 font-mono text-xs font-semibold text-accent">
                HP
              </span>
              <span className="font-display text-sm font-semibold text-ink">
                {personal.name}
              </span>
            </div>
            <p className="text-xs text-ink-subtle">{personal.location}</p>
          </div>

          <nav aria-label="Footer quick links" className="flex flex-wrap gap-x-4 gap-y-2">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="rounded-sm text-xs font-medium text-ink-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email Hari Prasath P"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-border/60 pt-5 text-center sm:text-left">
          <p className="text-xs text-ink-subtle">
            &copy; {year} {personal.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
