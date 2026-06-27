import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Code, FileDown } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import type { ContactItem } from '@/types';
import { isLocalResumeUrl } from '@/config/env';
import { MagneticButton } from '@/components/MagneticButton';
import { staggerContainer, fadeInUp } from '@/animations/variants';
import { SECTION_IDS } from '@/constants';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  code: Code,
  file: FileDown,
};

/** Fixed tile size — every contact card uses these exact dimensions */
const TILE_CLASS = 'w-44 h-44 shrink-0';

function ContactTile({ item }: { item: ContactItem }) {
  const Icon = iconMap[item.icon] ?? Mail;
  const isResume = item.id === 'resume';
  const resumeIsLocal = isResume && isLocalResumeUrl(item.url);

  return (
    <motion.div variants={fadeInUp} className={TILE_CLASS}>
      <MagneticButton
        as="a"
        href={item.url}
        download={resumeIsLocal ? true : undefined}
        wrapperClassName="w-full h-full"
        className="glass rounded-2xl p-4 flex flex-col items-center justify-center gap-2 w-44 h-44 overflow-hidden hover:glow-blue transition-shadow"
      >
        <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-accent-blue" />
        </div>
        <span className="text-white/40 text-[10px] uppercase tracking-wider shrink-0">
          {item.label}
        </span>
        <span className="text-white text-[11px] font-medium text-center leading-snug line-clamp-2 break-all px-1 w-full min-h-[2.5rem]">
          {item.value}
        </span>
      </MagneticButton>
    </motion.div>
  );
}

export function Contact() {
  const { contact, personal } = portfolioData;
  const firstRow = contact.slice(0, 3);
  const secondRow = contact.slice(3);

  return (
    <section id={SECTION_IDS.contact} className="section-padding relative">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Let's Build Something{' '}
            <span className="text-gradient">Amazing</span>
          </h2>
          {/* <p className="text-white/50 text-lg max-w-xl mx-auto">
            Open to opportunities in backend engineering, cloud infrastructure, and AI systems.
          </p> */}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 mb-12"
        >
          {/* Row 1 — 3 equal tiles */}
          <div className="grid grid-cols-3 gap-4">
            {firstRow.map((item) => (
              <ContactTile key={item.id} item={item} />
            ))}
          </div>

          {/* Row 2 — 2 tiles centred, same fixed size */}
          <div className="flex justify-center gap-4">
            {secondRow.map((item) => (
              <ContactTile key={item.id} item={item} />
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white/30 text-sm"
        >
          © {new Date().getFullYear()} {personal.name}. Built with React, TypeScript & Framer Motion.
        </motion.p>
      </div>
    </section>
  );
}
