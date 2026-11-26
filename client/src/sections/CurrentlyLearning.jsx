import { motion, useReducedMotion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { Card, Container, SectionHeading } from '../components';
import { portfolioData } from '../data/portfolio';

export default function CurrentlyLearning() {
  const { currentlyLearning } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="learning"
      className="border-t border-border/60 py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <Container className="space-y-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <SectionHeading
            eyebrow="03 // Currently Learning"
            title="Active Focus Areas"
            subtitle="Topics I am actively practicing and building deeper familiarity with."
          />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
        >
          <Card padding="lg" className="border-border-strong/70 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-base font-semibold text-ink sm:text-lg">
                  Learning Queue
                </span>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 border-dashed bg-accent/8 px-3 py-1 font-mono text-xs text-accent">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>In Progress</span>
              </span>
            </div>

            <ul className="space-y-3" aria-label="Currently learning topics">
              {currentlyLearning.map((topic, index) => (
                <motion.li
                  key={topic}
                  initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: 0.05 * index, ease: 'easeOut' }}
                  className="flex flex-col gap-2 rounded-xl border border-border bg-canvas/70 px-4 py-3.5 transition-colors hover:border-border-strong sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent sm:mt-0" aria-hidden="true" />
                    <span className="text-sm font-medium leading-relaxed text-ink sm:text-base">
                      {topic}
                    </span>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-accent/25 border-dashed bg-accent/5 px-2.5 py-0.5 font-mono text-xs text-accent-hover">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/80" aria-hidden="true" />
                    <span>in progress</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
