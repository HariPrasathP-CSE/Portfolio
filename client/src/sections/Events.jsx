import { motion, useReducedMotion } from 'framer-motion';
import { CalendarCheck, Code2, Users } from 'lucide-react';
import { Badge, Card, Container, SectionHeading } from '../components';
import { portfolioData } from '../data/portfolio';

const eventIconMap = {
  Hackathons: Code2,
  'Intercollege Event': Users,
};

export default function Events() {
  const { events } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="events"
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
            eyebrow="06 // Events"
            title="Events & Participation"
            subtitle={events.summary}
          />
        </motion.div>

        <div className="grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          {events.items.map((item, index) => {
            const Icon = eventIconMap[item.label] || CalendarCheck;
            return (
              <motion.div
                key={item.label}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08, ease: 'easeOut' }}
              >
                <Card interactive className="flex h-full items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                        {item.count} {item.label}
                      </h3>
                      <p className="font-mono text-xs text-ink-subtle">Attended</p>
                    </div>
                  </div>

                  <Badge variant="mono" icon={CalendarCheck}>
                    {item.count}
                  </Badge>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
