import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Server, Brain, Rocket } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { SECTION_IDS } from '@/constants';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  server: Server,
  brain: Brain,
  rocket: Rocket,
};

export function About() {
  const { journey } = portfolioData;

  return (
    <section id={SECTION_IDS.about} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Engineering Journey"
          subtitle="From academia to production systems — building real-world software."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative"
        >
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue/50 via-accent-purple/50 to-accent-cyan/50 md:-translate-x-px" />

          <div className="space-y-12">
            {journey.map((step, i) => {
              const Icon = iconMap[step.icon] ?? Server;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.id}
                  variants={fadeInUp}
                  transition={{ duration: 0.5 }}
                  className={`relative flex items-center gap-8 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                    <div className="glass rounded-2xl p-6 hover:glow-purple transition-shadow duration-500">
                      <p className="text-accent-cyan text-xs uppercase tracking-wider mb-1">
                        {step.title}
                      </p>
                      <h3 className="text-xl font-semibold text-white mb-2">{step.subtitle}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-card border-2 border-accent-purple flex items-center justify-center z-10"
                  >
                    <Icon className="w-4 h-4 text-accent-purple" />
                  </motion.div>

                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
