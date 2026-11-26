import { motion, useReducedMotion } from 'framer-motion';
import {
  Cloud,
  Code2,
  Container as ContainerIcon,
  Cpu,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Layout,
  Server,
  Table,
} from 'lucide-react';
import { Card, Container, LevelTag, SectionHeading } from '../components';
import { portfolioData } from '../data/portfolio';

const skillIconMap = {
  'Cloud Computing': Cloud,
  'Docker / DevOps': ContainerIcon,
  Python: Code2,
  'Python Backends (FastAPI/Flask)': Server,
  APIs: KeyRound,
  SQL: Table,
  Databases: Database,
  Embeddings: Layers,
  'Other languages': Cpu,
  Frontend: Layout,
  Tools: GitBranch,
};

const exactLevelTagValues = new Set(['Intermediate', 'Beginner', 'Learning']);

export default function Skills() {
  const { skills } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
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
            eyebrow="02 // Skills"
            title="Technical Stack & Experience"
            subtitle="Core cloud, backend, database, and programming skills with exact proficiency and project context."
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = skillIconMap[skill.category] || Code2;
            const isExactLevelTag = exactLevelTagValues.has(skill.level);
            const orderLabel = String(skill.order ?? index + 1).padStart(2, '0');

            return (
              <motion.div
                key={skill.category}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.25),
                  ease: 'easeOut',
                }}
              >
                <Card
                  interactive
                  className="flex h-full flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold tracking-tight text-ink">
                          {skill.category}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-ink-subtle shrink-0">
                      {orderLabel}
                    </span>
                  </div>

                  <div className="pt-1">
                    {isExactLevelTag ? (
                      <LevelTag level={skill.level} />
                    ) : (
                      <div className="inline-block rounded-lg border border-border bg-canvas/75 px-3 py-1.5 text-sm leading-relaxed text-ink-muted">
                        {skill.level}
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
