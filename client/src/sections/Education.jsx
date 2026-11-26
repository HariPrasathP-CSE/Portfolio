import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { Badge, Card, Container, SectionHeading } from '../components';
import { portfolioData } from '../data/portfolio';

export default function Education() {
  const { education } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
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
            eyebrow="05 // Education"
            title="Academic Timeline"
            subtitle="Educational background listed from current undergraduate studies to school foundations."
          />
        </motion.div>

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-border sm:left-3"
          />

          <ol className="space-y-6">
            {education.map((item, index) => {
              const isCurrent = item.period.toLowerCase().includes('present');
              return (
                <motion.li
                  key={`${item.degreeOrLevel}-${item.period}`}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
                  className="relative"
                >
                  {/* Timeline node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[28px] ${
                      isCurrent
                        ? 'border-accent bg-accent/20 shadow-sm shadow-accent/30'
                        : 'border-border-strong bg-surface'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCurrent ? 'bg-accent' : 'bg-ink-subtle'
                      }`}
                    />
                  </span>

                  <Card interactive className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                          {item.degreeOrLevel}
                        </h3>
                      </div>
                      <p className="pl-10.5 text-sm text-ink-muted sm:text-base">
                        {item.institution}
                      </p>
                    </div>

                    <div className="pl-10.5 sm:pl-0 shrink-0">
                      <Badge
                        variant={isCurrent ? 'accent' : 'mono'}
                        icon={Calendar}
                      >
                        {item.period}
                      </Badge>
                    </div>
                  </Card>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
