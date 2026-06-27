import { lazy, Suspense, useState, useCallback } from 'react';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navbar } from '@/components/Navbar';
import { ArchitectureNetwork } from '@/components/animations/ArchitectureNetwork';
import { TerminalOverlay } from '@/components/TerminalOverlay';
import { Hero } from '@/components/sections/Hero';
import { useKonamiCode } from '@/hooks/useKonamiCode';
import { useEasterEggs } from '@/hooks/useEasterEggs';
import { useEngineerMode } from '@/hooks/useEngineerMode';
import { SECTION_IDS } from '@/constants';
import { CursorGlow } from '@/components/animations/CursorGlow';
import { EngineerModeBanner } from '@/components/EngineerModeBanner';

const About = lazy(() => import('@/components/sections/About').then((m) => ({ default: m.About })));
const Experience = lazy(() => import('@/components/sections/Experience').then((m) => ({ default: m.Experience })));
const Skills = lazy(() => import('@/components/sections/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import('@/components/sections/Projects').then((m) => ({ default: m.Projects })));
const AIEngineering = lazy(() => import('@/components/sections/AIEngineering').then((m) => ({ default: m.AIEngineering })));
const CloudArchitecture = lazy(() => import('@/components/sections/CloudArchitecture').then((m) => ({ default: m.CloudArchitecture })));
const Philosophy = lazy(() => import('@/components/sections/Philosophy').then((m) => ({ default: m.Philosophy })));
const Timeline = lazy(() => import('@/components/sections/Timeline').then((m) => ({ default: m.Timeline })));
const Contact = lazy(() => import('@/components/sections/Contact').then((m) => ({ default: m.Contact })));

function SectionFallback() {
  return <div className="section-padding h-32" />;
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cloudHighlight, setCloudHighlight] = useState(false);
  const [aiHighlight, setAiHighlight] = useState(false);
  const { engineerMode, setEngineerMode } = useEngineerMode();

  const handleEasterEgg = useCallback((action: 'terminal' | 'cloud' | 'ai-workflow' | null) => {
    if (action === 'terminal') setTerminalOpen(true);
    if (action === 'cloud') {
      setCloudHighlight(true);
      document.getElementById(SECTION_IDS.cloud)?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => setCloudHighlight(false), 3000);
    }
    if (action === 'ai-workflow') {
      setAiHighlight(true);
      document.getElementById(SECTION_IDS.ai)?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => setAiHighlight(false), 3000);
    }
  }, []);

  useEasterEggs(handleEasterEgg);
  useKonamiCode(() => setEngineerMode(true));

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <div className="relative min-h-screen">
          <CursorGlow />
          <EngineerModeBanner active={engineerMode} />
          <ArchitectureNetwork />
          <Navbar />
          <main className="relative z-10">
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <About />
              <Experience />
              <Skills />
              <Projects />
              <div className={aiHighlight ? 'ring-2 ring-accent-purple/50 rounded-3xl transition-all' : ''}>
                <AIEngineering />
              </div>
              <CloudArchitecture highlight={cloudHighlight} />
              <Philosophy />
              <Timeline />
              {/* <GitHubDashboard /> */}
              <Contact />
            </Suspense>
          </main>
          <TerminalOverlay open={terminalOpen} onClose={() => setTerminalOpen(false)} />
        </div>
      )}
    </>
  );
}
