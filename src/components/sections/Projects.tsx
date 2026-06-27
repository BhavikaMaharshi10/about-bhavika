import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { FlowDiagram } from '@/components/animations/FlowDiagram';
import { ProjectLinkButtons } from '@/components/ProjectLinkButtons';
import { isValidProjectLink } from '@/utils/navigation';
import { SECTION_IDS } from '@/constants';
import { cn } from '@/utils/cn';

export function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>('ai-job-search');

  return (
    <section id={SECTION_IDS.projects} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Featured Projects"
          subtitle="Production-grade systems — from AI pipelines to full-stack platforms."
        />

        <div className="space-y-6">
          {portfolioData.projects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();
            const hasLinks =
              isValidProjectLink(project.githubUrl) || isValidProjectLink(project.demoUrl);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden hover:glow-blue transition-shadow duration-500"
              >
                <button
                  className="w-full p-6 md:p-8 text-left"
                  onClick={() => setExpandedId(isExpanded ? null : project.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-accent-cyan uppercase tracking-wider">
                          Project {index + 1}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-white/50 text-sm mb-4">{project.highlight}</p>

                      {hasLinks && (
                        <ProjectLinkButtons
                          githubUrl={project.githubUrl}
                          demoUrl={project.demoUrl}
                          className="mb-4"
                          onClick={stopPropagation}
                        />
                      )}

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-accent-purple/10 text-accent-purple text-xs"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ChevronDown
                      className={cn(
                        'w-5 h-5 text-white/40 shrink-0 transition-transform',
                        isExpanded && 'rotate-180'
                      )}
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-8 pb-8 grid md:grid-cols-2 gap-8 border-t border-white/5 pt-6">
                        <div className="space-y-6">
                          {hasLinks && (
                            <ProjectLinkButtons
                              githubUrl={project.githubUrl}
                              demoUrl={project.demoUrl}
                              size="md"
                            />
                          )}

                          <div>
                            <h4 className="text-sm font-semibold text-accent-blue uppercase tracking-wider mb-2">
                              Problem
                            </h4>
                            <p className="text-white/60 text-sm leading-relaxed">
                              {project.problem}
                            </p>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-accent-purple uppercase tracking-wider mb-2">
                              Architecture
                            </h4>
                            <ul className="space-y-2">
                              {project.architecture.map((item) => (
                                <li key={item} className="text-white/60 text-sm flex gap-2">
                                  <span className="text-accent-cyan">▸</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {project.features && (
                            <div>
                              <h4 className="text-sm font-semibold text-accent-cyan uppercase tracking-wider mb-2">
                                Features
                              </h4>
                              <ul className="space-y-2">
                                {project.features.map((f) => (
                                  <li key={f} className="text-white/60 text-sm flex gap-2">
                                    <span className="text-accent-blue">▸</span>
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col items-center justify-center">
                          <h4 className="text-sm font-semibold text-accent-cyan uppercase tracking-wider mb-6 self-start md:self-center">
                            {project.pipeline ? 'Pipeline' : 'Architecture Flow'}
                          </h4>
                          {project.pipeline ? (
                            <FlowDiagram steps={project.pipeline} highlight />
                          ) : (
                            <FlowDiagram
                              steps={project.architecture.slice(0, 5).map((a) =>
                                a.split(' ').slice(0, 2).join(' ')
                              )}
                            />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
