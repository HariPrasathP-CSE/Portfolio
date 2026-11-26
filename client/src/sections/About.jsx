import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, GraduationCap, MapPin } from 'lucide-react';
import { Card, Container, SectionHeading } from '../components';
import { portfolioData } from '../data/portfolio';

const factIconMap = {
  location: MapPin,
  education: GraduationCap,
  focus: Cloud,
};

export default function About() {
  const { about } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
      <Container className="space-y-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <SectionHeading
            eyebrow="01 // About"
            title="Background & Infrastructure Focus"
          />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
        >
          <Card padding="lg" className="border-border-strong/60">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base sm:leading-loose">
              {about.summary}
            </p>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {about.quickFacts.map((fact, index) => {
            const Icon = factIconMap[fact.id] || Cloud;
            return (
              <motion.div
                key={fact.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.08 * (index + 1), ease: 'easeOut' }}
              >
                <Card interactive className="h-full space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                      {fact.label}
                    </p>
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-ink">{fact.value}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
