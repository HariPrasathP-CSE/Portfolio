import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Cloud,
  ExternalLink,
  FolderGit2,
  Github,
  Server,
  Sparkles,
} from 'lucide-react';
import {
  ArchitectureDiagram,
  Badge,
  Button,
  Card,
  Container,
  SectionHeading,
} from '../components';
import { portfolioData } from '../data/portfolio';

function ProjectCard({ project, index, shouldReduceMotion }) {
  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
    >
      <Card padding="lg" className="border-border-strong/70 space-y-6">
        {/* Header & Links */}
        <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" icon={FolderGit2}>
                Featured Project
              </Badge>
              {project.stack?.map((tech) => (
                <Badge key={tech} variant="mono">
                  {tech}
                </Badge>
              ))}
            </div>

            <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {project.title}
            </h3>

            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.description}
            </p>
          </div>

          {project.links && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.links.liveDemo && (
                <Button
                  variant="primary"
                  size="md"
                  href={project.links.liveDemo}
                  rightIcon={ExternalLink}
                >
                  Live Demo
                </Button>
              )}
              {project.links.github && (
                <Button
                  variant="secondary"
                  size="md"
                  href={project.links.github}
                  leftIcon={Github}
                >
                  GitHub
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Key Features */}
        {project.features?.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
              Key Features
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-lg border border-border bg-canvas/60 px-3.5 py-2.5 text-sm text-ink-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Cloud Deployment + Backend and API Highlights */}
        {(project.cloudDeployment || project.backendHighlights?.length > 0) && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {project.cloudDeployment && (
              <div className="rounded-xl border border-border bg-surface-elevated/40 p-4 sm:p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                    <Cloud className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h4 className="font-display text-base font-semibold text-ink">
                    Cloud deployment
                  </h4>
                </div>

                {project.cloudDeployment.tiers?.length > 0 && (
                  <div className="space-y-2.5">
                    {project.cloudDeployment.tiers.map((tier) => (
                      <div
                        key={tier.role}
                        className="rounded-lg border border-border bg-canvas/70 px-3.5 py-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-ink-subtle">{tier.role}</span>
                          <Badge variant="accent">{tier.platform}</Badge>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                          {tier.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {project.cloudDeployment.connection && (
                  <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {project.cloudDeployment.connection}
                  </p>
                )}
              </div>
            )}

            {project.backendHighlights?.length > 0 && (
              <div className="rounded-xl border border-border bg-surface-elevated/40 p-4 sm:p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                    <Server className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h4 className="font-display text-base font-semibold text-ink">
                    Backend and API highlights
                  </h4>
                </div>

                <ul className="space-y-2.5">
                  {project.backendHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-canvas/70 px-3.5 py-2.5 text-sm text-ink"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Cloud Architecture Diagram */}
        {project.architectureFlow?.length > 0 && (
          <ArchitectureDiagram nodes={project.architectureFlow} />
        )}
      </Card>
    </motion.article>
  );
}

export default function Projects() {
  const { projects, comingSoonProject } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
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
            eyebrow="04 // Projects"
            title="Deployed Applications"
            subtitle="Full-stack engineering and multi-tier cloud deployments built with clear API design."
          />
        </motion.div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}

          {comingSoonProject && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
            >
              <Card
                padding="lg"
                className="border-dashed border-border-strong bg-surface/40 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Badge variant="mono" icon={Sparkles}>
                      {comingSoonProject.badge}
                    </Badge>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {comingSoonProject.title}
                  </h3>
                  <p className="text-sm text-ink-muted">{comingSoonProject.description}</p>
                </div>

                <span className="font-mono text-xs text-ink-subtle shrink-0">
                  slot // next-release
                </span>
              </Card>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}
