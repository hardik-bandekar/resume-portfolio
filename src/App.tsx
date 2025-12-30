import AboutSection from "./components/portfolio/AboutSection";
import AchievementsSection from "./components/portfolio/AchievementsSection";
import ContactSection from "./components/portfolio/ContactSection";
import Footer from "./components/portfolio/Footer";
import HeroSection from "./components/portfolio/HeroSection";
import Navigation from "./components/portfolio/Navigation";
import ProjectsSection from "./components/portfolio/ProjectsSection";
import ResumeSection from "./components/portfolio/ResumeSection";
import SkillsSection from "./components/portfolio/SkillsSection";
import TimelineSection from "./components/portfolio/TimelineSection";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <TimelineSection />
      <ProjectsSection />
      <AchievementsSection />
      {/* <ResumeSection /> */}
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
