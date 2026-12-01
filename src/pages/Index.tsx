import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import ScrollChipBackground from '@/components/ScrollChipBackground';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import { profile } from '@/data/resume';

import InterviewChat from '@/components/InterviewChat';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>{profile.title}</title>
        <meta name="description" content={profile.description} />
        <meta name="keywords" content="AI automation, AI voice agents, Newo, n8n, Zapier, Make.com, GoHighLevel, operations manager, web development" />
        <meta property="og:title" content={profile.title} />
        <meta property="og:description" content={profile.description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://reyesintegrations.com/" />
      </Helmet>

      <div className="min-h-screen">
        <ScrollChipBackground />
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          
          <InterviewChat />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
