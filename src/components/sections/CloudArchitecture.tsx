import { motion } from 'framer-motion';
import { CloudArchitectureDiagram } from '@/components/animations/CloudArchitectureDiagram';
import { SectionHeader } from '@/components/SectionHeader';
import { SECTION_IDS } from '@/constants';

interface CloudArchitectureProps {
  highlight?: boolean;
}

export function CloudArchitecture({ highlight = false }: CloudArchitectureProps) {
  return (
    <section
      id={SECTION_IDS.cloud}
      className={`section-padding relative ${highlight ? 'ring-2 ring-accent-cyan/50 rounded-3xl' : ''}`}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Cloud Architecture"
          subtitle="Serverless AWS infrastructure — from API Gateway to observability."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="glass rounded-3xl p-8 md:p-12 glow-cyan max-w-md w-full">
            <CloudArchitectureDiagram animate />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {['Lambda', 'Step Functions', 'CloudFormation', 'CloudWatch'].map((service) => (
            <div
              key={service}
              className="glass rounded-xl p-4 text-center text-sm text-white/70 hover:text-accent-cyan transition-colors"
            >
              {service}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
