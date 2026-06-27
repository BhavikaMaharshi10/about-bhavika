import { motion } from 'framer-motion';

const CLOUD_STEPS = [
  'Client',
  'API Gateway',
  'Lambda',
  'Step Functions',
  'S3',
  'CloudWatch',
  'PostgreSQL',
];

interface CloudArchitectureDiagramProps {
  animate?: boolean;
  className?: string;
}

export function CloudArchitectureDiagram({ animate = true, className }: CloudArchitectureDiagramProps) {
  return (
    <div className={`relative ${className ?? ''}`}>
      <div className="flex flex-col items-center gap-1 md:gap-2">
        {CLOUD_STEPS.map((step, i) => (
          <div key={step} className="flex flex-col items-center w-full max-w-xs">
            <motion.div
              initial={animate ? { opacity: 0, x: -20 } : false}
              whileInView={animate ? { opacity: 1, x: 0 } : undefined}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(6, 182, 212, 0.5)' }}
              className="glass w-full rounded-xl px-6 py-3 text-center text-sm font-medium border border-white/5 transition-colors"
            >
              <span className="text-accent-cyan/60 text-xs mr-2">AWS</span>
              {step}
            </motion.div>
            {i < CLOUD_STEPS.length - 1 && (
              <div className="relative flex flex-col items-center py-1 h-8">
                <div className="w-px h-full bg-gradient-to-b from-accent-blue/40 to-accent-purple/40" />
                {animate && (
                  <motion.div
                    className="absolute w-2 h-2 rounded-full bg-accent-cyan shadow-lg shadow-cyan-500/50"
                    animate={{ y: [0, 24, 0], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.4,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AIWorkflowDiagram({ className }: { className?: string }) {
  const steps = ['User', 'Retriever', 'Context', 'LLM', 'Validation', 'Response'];
  return (
    <div className={`flex flex-wrap justify-center gap-3 md:gap-4 ${className ?? ''}`}>
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl px-4 py-2 text-sm font-medium border border-accent-purple/20"
          >
            {step}
          </motion.div>
          {i < steps.length - 1 && (
            <motion.span
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="text-accent-purple hidden sm:inline"
            >
              →
            </motion.span>
          )}
        </div>
      ))}
    </div>
  );
}

export { CLOUD_STEPS };
