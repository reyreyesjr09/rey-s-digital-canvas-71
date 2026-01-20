import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Rey Reyes Jr | AI Automation Specialist & Full-Stack Developer</title>
        <meta 
          name="description" 
          content="Professional portfolio of Reynaldo Jr - AI Automation Specialist & Full-Stack Developer with 9+ years of experience in automation, web development, and CRM implementation." 
        />
        <meta name="keywords" content="AI automation, full-stack developer, n8n, Zapier, Make.com, GoHighLevel, virtual assistant, web development" />
        <meta property="og:title" content="Rey Reyes Jr | AI Automation Specialist" />
        <meta property="og:description" content="Building modern web experiences and AI-powered automations that save time and drive results." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://reyreyes.dev" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <ExperienceSection />
          <ProjectsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
