import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Cloud, Download, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { Button, Container } from '../components';
import { portfolioData } from '../data/portfolio';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  const { personal, hero } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: 'easeOut' },
  });

  const handleAnchorScroll = (e, id) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border/60 py-14 sm:py-20 lg:py-24 scroll-mt-16"
    >
      {/* Subtle ambient sky-blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-accent/8 blur-3xl"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <div className="space-y-6 lg:col-span-7">
            <motion.div {...fadeUp(0)}>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{hero.statusLabel}</span>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.08)} className="space-y-3">
              <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {personal.name}
              </h1>
              <p className="font-mono text-xs leading-relaxed tracking-wide text-accent sm:text-sm">
                {personal.tagline}
              </p>
            </motion.div>

            <motion.p
              {...fadeUp(0.16)}
              className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              {hero.intro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div {...fadeUp(0.24)} className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                onClick={(e) => handleAnchorScroll(e, 'projects')}
                rightIcon={ArrowRight}
              >
                {hero.ctas.projects}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href={personal.resumeUrl}
                download="Hari_Prasath_P_Resume.pdf"
                leftIcon={Download}
              >
                {hero.ctas.resume}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="#contact"
                onClick={(e) => handleAnchorScroll(e, 'contact')}
                leftIcon={Mail}
              >
                {hero.ctas.contact}
              </Button>
            </motion.div>

            {/* Social Icon Links */}
            <motion.div {...fadeUp(0.32)} className="flex items-center gap-3 pt-2">
              <span className="font-mono text-xs text-ink-subtle">Connect //</span>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/50 hover:bg-surface-elevated hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-ink-muted transition-colors hover:border-accent/50 hover:bg-surface-elevated hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Circular Profile Photo + Terminal Accent */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-end"
          >
            {/* Circular Profile Photo Slot */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full bg-accent/15 blur-xl"
              />
              <div className="relative rounded-full border border-accent/35 bg-surface p-2 shadow-lg shadow-accent/10">
                <img
                  src={profileImg}
                  alt={`${personal.name} portrait`}
                  width={224}
                  height={224}
                  loading="lazy"
                  decoding="async"
                  className="h-44 w-44 rounded-full border border-border-strong object-cover sm:h-52 sm:w-52 lg:h-56 lg:w-56"
                />
              </div>
            </motion.div>

            {/* Terminal-Style Infrastructure Visual Accent */}
            <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border bg-surface/95 shadow-lg shadow-canvas/60 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-border bg-surface-elevated/60 px-3.5 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-subtle">
                  <Terminal className="h-3 w-3 text-accent" aria-hidden="true" />
                  <span>{hero.terminalTitle}</span>
                </div>
              </div>

              <div className="space-y-1.5 p-3.5 font-mono text-xs">
                <p className="text-accent">$ cat profile.env</p>
                {hero.terminalLines.map((line) => (
                  <div key={line.key} className="flex items-start gap-2 text-ink-muted">
                    <span className="shrink-0 text-ink-subtle">{line.key}=</span>
                    <span className="min-w-0 break-words text-ink">&quot;{line.value}&quot;</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
