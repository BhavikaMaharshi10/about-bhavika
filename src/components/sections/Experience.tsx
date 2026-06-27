import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, Building2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { GlassCard } from '@/components/SectionHeader';
import { SECTION_IDS } from '@/constants';
import { cn } from '@/utils/cn';

function MetricCard({ label, value, from, to, prefix }: {
  label: string;
  value?: string;
  from?: string;
  to?: string;
  prefix?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass rounded-xl p-4 text-center min-w-[140px]"
    >
      {prefix && <p className="text-white/40 text-xs mb-1">{prefix}</p>}
      {from && to ? (
        <div className="flex items-center justify-center gap-2">
          <span className="text-white/40 text-lg line-through">{from}</span>
          <span className="text-accent-cyan">↓</span>
          <span className="text-2xl font-bold text-gradient">{to}</span>
        </div>
      ) : (
        <p className="text-2xl font-bold text-gradient">{value}</p>
      )}
      <p className="text-white/50 text-xs mt-1">{label}</p>
    </motion.div>
  );
}

function ExperienceCard({ exp, index }: { exp: typeof portfolioData.experience[0]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="flex-shrink-0 w-[340px] sm:w-[400px] md:w-[480px]"
    >
      <GlassCard className="h-full">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Building2 className="w-4 h-4 text-accent-blue" />
              <span className="text-accent-blue text-sm">{exp.company}</span>
            </div>
            <h3 className="text-xl font-bold text-white">{exp.role}</h3>
            <p className="text-white/40 text-sm">{exp.period}</p>
          </div>
          <span className="px-2 py-1 rounded-md bg-white/5 text-xs text-white/50 capitalize">
            {exp.type}
          </span>
        </div>

        <ul className="space-y-2 mb-4">
          {exp.highlights.slice(0, expanded ? undefined : 3).map((h) => (
            <li key={h} className="text-white/60 text-sm flex gap-2">
              <span className="text-accent-cyan mt-1">▸</span>
              {h}
            </li>
          ))}
        </ul>

        {exp.metrics && expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex flex-wrap gap-3 mb-4"
          >
            {exp.metrics.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </motion.div>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {exp.technologies.map((t) => (
            <span key={t} className="px-2 py-1 rounded-md bg-accent-blue/10 text-accent-blue text-xs">
              {t}
            </span>
          ))}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm text-white/50 hover:text-white transition-colors"
        >
          {expanded ? 'Show less' : 'Show more'}
          <ChevronDown className={cn('w-4 h-4 transition-transform', expanded && 'rotate-180')} />
        </button>
      </GlassCard>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id={SECTION_IDS.experience} className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Experience"
          subtitle="Building production systems and shipping impact at scale."
        />

        <div className="overflow-x-auto pb-4 -mx-4 px-4 scrollbar-thin">
          <div className="flex gap-6 w-max">
            {portfolioData.experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
