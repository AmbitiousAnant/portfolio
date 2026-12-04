import { NavigationProvider } from '@/components/navigation/NavigationContext';
import { NavigationSystem } from '@/components/navigation/NavigationSystem';
import { CursorAura } from '@/components/shared/CursorAura';
import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/about/AboutSection';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { KaggleSection } from '@/components/kaggle/KaggleSection';
import { ExperienceSection } from '@/components/experience/ExperienceSection';
import { SkillsSection } from '@/components/skills/SkillsSection';
import { AchievementsSection } from '@/components/achievements/AchievementsSection';
import { ContactSection } from '@/components/contact/ContactSection';

export default function HomePage() {
  return (
    <NavigationProvider>
      <CursorAura />
      <NavigationSystem />
      <main
        id="main-content"
        className="ns-ambient-canvas relative flex min-h-screen flex-col"
      >
        <div
          aria-hidden="true"
          className="ns-noise-overlay pointer-events-none fixed inset-0 z-0"
        />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <KaggleSection />
        <ExperienceSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
    </NavigationProvider>
  );
}
