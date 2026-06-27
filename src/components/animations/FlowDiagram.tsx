import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';

interface FlowDiagramProps {
  steps: string[];
  className?: string;
  animated?: boolean;
  highlight?: boolean;
}

export function FlowDiagram({ steps, className, animated = true, highlight = false }: FlowDiagramProps) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className ?? ''}`}>
      {steps.map((step, i) => (
        <div key={step} className="flex flex-col items-center">
          <motion.div
            initial={animated ? { opacity: 0, scale: 0.8 } : false}
            whileInView={animated ? { opacity: 1, scale: 1 } : undefined}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.4 }}
            className={`glass rounded-xl px-5 py-2.5 text-sm font-medium text-white/90 min-w-[140px] text-center ${
              highlight ? 'border border-accent-cyan/30 glow-cyan' : ''
            }`}
          >
            {step}
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              initial={animated ? { opacity: 0 } : false}
              whileInView={animated ? { opacity: 1 } : undefined}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 + 0.1 }}
              className="flex flex-col items-center py-1"
            >
              <div className="w-px h-4 bg-gradient-to-b from-accent-blue/50 to-accent-purple/50" />
              {animated && (
                <motion.div
                  animate={{ y: [0, 8, 0], opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                  className="w-1.5 h-1.5 rounded-full bg-accent-cyan"
                />
              )}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

interface AnimatedPipelineProps {
  pipelineId: string;
}

export function AnimatedPipeline({ pipelineId }: AnimatedPipelineProps) {
  const project = portfolioData.projects.find((p) => p.id === pipelineId);
  if (!project?.pipeline) return null;
  return <FlowDiagram steps={project.pipeline} highlight />;
}
