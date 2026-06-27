import { motion } from 'framer-motion';
import {
  TrendingUp, Zap, BookOpen, Cloud, Sparkles, RefreshCw, Shield,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { staggerContainer, fadeInUp } from '@/animations/variants';
import { SECTION_IDS } from '@/constants';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  trending: TrendingUp,
  zap: Zap,
  book: BookOpen,
  cloud: Cloud,
  sparkles: Sparkles,
  refresh: RefreshCw,
  shield: Shield,
};

export function Philosophy() {
  return (
    <section id={SECTION_IDS.philosophy} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Engineering Philosophy"
          subtitle="Principles that guide how I build software."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {portfolioData.philosophy.map((card) => {
            const Icon = iconMap[card.icon] ?? Shield;
            return (
              <motion.div
                key={card.id}
                variants={fadeInUp}
                whileHover={{
                  y: -8,
                  boxShadow: '0 25px 50px rgba(59, 130, 246, 0.12)',
                  borderColor: 'rgba(59, 130, 246, 0.3)',
                }}
                className="glass rounded-2xl p-6 border border-white/5 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent-blue" />
                </div>
                <h3 className="font-semibold text-white mb-2">{card.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
