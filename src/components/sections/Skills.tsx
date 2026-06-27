import { motion } from 'framer-motion';
import {
  Server, Database, Cloud, Brain, Wrench, Code2,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { staggerContainer, fadeInUp } from '@/animations/variants';
import { SECTION_IDS } from '@/constants';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  server: Server,
  database: Database,
  cloud: Cloud,
  brain: Brain,
  wrench: Wrench,
  code: Code2,
};

export function Skills() {
  return (
    <section id={SECTION_IDS.skills} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Skills Dashboard"
          subtitle="Technologies and tools for building production-grade systems."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {portfolioData.skills.map((category) => {
            const Icon = iconMap[category.icon] ?? Server;

            return (
              <motion.div
                key={category.id}
                variants={fadeInUp}
                whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.25)' }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-5 border border-white/5 hover:border-accent-blue/20 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-accent-blue" />
                  </div>
                  <h3 className="font-semibold text-white">{category.name}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/80 border border-white/5 hover:border-accent-purple/30 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
