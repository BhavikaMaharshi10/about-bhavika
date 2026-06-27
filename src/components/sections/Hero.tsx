import { motion } from 'framer-motion';
import { Download, FolderKanban } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { isLocalResumeUrl } from '@/config/env';
import { useMouseParallax } from '@/hooks/useMouseParallax';
import { MagneticButton } from '@/components/MagneticButton';
import { LaptopMockup } from '@/components/animations/LaptopMockup';
import { scrollToSection } from '@/utils/navigation';
import { fadeInUp, staggerContainer } from '@/animations/variants';
import { SECTION_IDS } from '@/constants';

export function Hero() {
  const { personal, heroTags } = portfolioData;
  const parallax = useMouseParallax(12);

  return (
    <section
      id={SECTION_IDS.hero}
      className="relative min-h-screen flex items-center section-padding pt-32"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-12 xl:gap-16">
          {/* Profile + laptop — left column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center lg:items-start gap-8 shrink-0"
          >
            <motion.div style={{ x: parallax.x, y: parallax.y }} className="relative">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent-blue/30 via-accent-purple/30 to-accent-cyan/30 blur-xl opacity-60" />
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-[2rem] overflow-hidden ring-2 ring-white/10 shadow-2xl shadow-purple-500/20">
                  <img
                    src={personal.profileImage}
                    alt={`${personal.name} profile`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </motion.div>
            </motion.div>

            <LaptopMockup />
          </motion.div>

          {/* Main hero content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex-1 space-y-6 min-w-0"
          >
            <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
              <p className="text-accent-cyan text-sm font-medium tracking-widest uppercase mb-4">
                Portfolio
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                {personal.name}
              </h1>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gradient"
            >
              {personal.title}
            </motion.h2>

            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-1"
            >
              {personal.tagline.map((line) => (
                <p key={line} className="text-base sm:text-lg lg:text-xl text-white/70">
                  {line}
                </p>
              ))}
            </motion.div>

            <motion.p
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/50 text-sm sm:text-base max-w-xl leading-relaxed"
            >
              {personal.introduction}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <MagneticButton
                as="a"
                href={`#${SECTION_IDS.projects}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(SECTION_IDS.projects);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple text-white font-medium shadow-lg shadow-blue-500/20"
              >
                <FolderKanban size={18} />
                View Projects
              </MagneticButton>
              <MagneticButton
                as="a"
                href={portfolioData.resumeUrl}
                download={isLocalResumeUrl(portfolioData.resumeUrl) ? true : undefined}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-white font-medium hover:bg-white/10"
              >
                <Download size={18} />
                Download Resume
              </MagneticButton>
              {/* {github && (
                <MagneticButton
                  as="a"
                  href={github.url}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white/80 hover:text-white"
                >
                  <FaGithub size={20} />
                </MagneticButton>
              )}
              {linkedin && (
                <MagneticButton
                  as="a"
                  href={linkedin.url}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-white/80 hover:text-white"
                >
                  <FaLinkedin size={20} />
                </MagneticButton>
              )} */}
            </motion.div>
          </motion.div>

          {/* Info card — right, no profile pic */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-full lg:w-auto lg:max-w-xs shrink-0"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-strong rounded-3xl p-6 lg:p-8 glow-blue"
            >
              <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Current Role</p>
              <p className="text-white font-semibold text-lg mb-1">{personal.currentRole}</p>
              <p className="text-accent-blue text-sm mb-6">@ {personal.currentCompany}</p>

              <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Experience</p>
              <div className="flex flex-wrap gap-2">
                {heroTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/80 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
