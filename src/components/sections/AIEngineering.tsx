import { motion } from 'framer-motion';
import {
  MessageSquare, Search, BarChart3, Bot, Cpu, Database, Workflow,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { AIWorkflowDiagram } from '@/components/animations/CloudArchitectureDiagram';
import { staggerContainer, fadeInUp } from '@/animations/variants';
import { SECTION_IDS } from '@/constants';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  message: MessageSquare,
  search: Search,
  chart: BarChart3,
  bot: Bot,
  cpu: Cpu,
  database: Database,
  workflow: Workflow,
};

export function AIEngineering() {
  return (
    <section id={SECTION_IDS.ai} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Building AI Systems"
          subtitle="LLM-powered applications, RAG pipelines, and intelligent automation."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-16"
        >
          {portfolioData.aiCards.map((card) => {
            const Icon = iconMap[card.icon] ?? Bot;
            return (
              <motion.div
                key={card.id}
                variants={fadeInUp}
                whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.15)' }}
                className="glass rounded-2xl p-5 border border-white/5 hover:border-accent-purple/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent-purple" />
                </div>
                <h3 className="font-semibold text-white mb-2">{card.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-center text-lg font-semibold text-white/80 mb-8">
            AI Request Workflow
          </h3>
          <AIWorkflowDiagram />
        </motion.div>
      </div>
    </section>
  );
}
