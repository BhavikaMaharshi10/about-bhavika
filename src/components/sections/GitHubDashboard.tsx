import { motion } from 'framer-motion';
import { FaGithub, FaStar } from 'react-icons/fa';
import { GitCommit, FolderGit2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { SectionHeader } from '@/components/SectionHeader';
import { SECTION_IDS } from '@/constants';

const contributionColors = [
  'bg-white/5',
  'bg-accent-blue/20',
  'bg-accent-blue/40',
  'bg-accent-blue/60',
  'bg-accent-cyan/80',
];

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold text-gradient"
    >
      {value.toLocaleString()}{suffix}
    </motion.span>
  );
}

export function GitHubDashboard() {
  const { github } = portfolioData;

  return (
    <section id={SECTION_IDS.github} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="GitHub Dashboard"
          subtitle="Open source contributions and engineering activity."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Repositories', value: github.repositories, icon: FolderGit2 },
            { label: 'Stars', value: github.stars, icon: FaStar },
            { label: 'Commits', value: github.commits, icon: GitCommit },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <stat.icon className="w-6 h-6 text-accent-blue mx-auto mb-3" />
              <AnimatedCounter value={stat.value} />
              <p className="text-white/50 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-2 mb-6">
            <FaGithub className="text-white/60" />
            <span className="text-white/60 text-sm">Contribution Activity</span>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="flex gap-[3px] min-w-max">
              {github.contributions.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((level, di) => (
                    <motion.div
                      key={`${wi}-${di}`}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (wi * 7 + di) * 0.002 }}
                      className={`w-[11px] h-[11px] rounded-sm ${contributionColors[level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-white/40 text-sm mb-4">Top Languages</p>
            <div className="space-y-3">
              {github.languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-3">
                  <span className="text-white/70 text-sm w-24">{lang.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                  <span className="text-white/40 text-sm w-10 text-right">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
