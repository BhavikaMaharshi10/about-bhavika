import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { SECTION_IDS } from '@/constants';

export function Timeline() {
  const { timeline } = portfolioData;

  return (
    <section id={SECTION_IDS.timeline} className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Timeline"
          subtitle="Key milestones in my engineering career."
          align="center"
        />

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent -translate-y-1/2" />

          <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-4 relative">
            {timeline.map((event, i) => (
              <motion.div
                key={event.year + event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex md:flex-col items-center text-center flex-1"
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-4 h-4 rounded-full bg-accent-purple border-4 border-background z-10 mb-4 md:mb-6 shadow-lg shadow-purple-500/30"
                />
                <div className="glass rounded-xl p-4 w-full max-w-[180px]">
                  <p className="text-accent-cyan font-bold text-lg">{event.year}</p>
                  <p className="text-white font-semibold text-sm mt-1">{event.title}</p>
                  <p className="text-white/40 text-xs mt-1">{event.description}</p>
                </div>
                {i < timeline.length - 1 && (
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="hidden md:block absolute text-accent-purple/50 text-xl"
                    style={{ left: `${((i + 0.5) / timeline.length) * 100}%`, top: 'calc(50% - 12px)' }}
                  >
                    ↓
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
