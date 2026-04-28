
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/portfolio/HeroSection';
import SocialBar from '../components/portfolio/SocialBar';
import ProjectsShowcase from '../components/portfolio/ProjectsShowcase';
import Timeline from '../components/portfolio/Timeline';
import Testimonials from '../components/portfolio/Testimonials';
import TechStack from '../components/portfolio/TechStack';
import ContactSection from '../components/portfolio/ContactSection';
import PortfolioFooter from '../components/portfolio/PortfolioFooter';
import ThemeToggle from '../components/ThemeToggle';

const Portfolio = () => {
  useEffect(() => {
    // Set page title
    document.title = "Sushant Rai - Portfolio";
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          document.querySelector(href)?.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
    
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', function (e) {
          e.preventDefault();
          const href = this.getAttribute('href');
          if (href) {
            document.querySelector(href)?.scrollIntoView({
              behavior: 'smooth'
            });
          }
        });
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 text-gray-900 dark:text-gray-100 overflow-x-hidden">
      {/* Fixed theme toggle and social bar */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>
      <SocialBar />
      
      {/* Main content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <HeroSection />
        <ProjectsShowcase />
        <Timeline />
        <Testimonials />
        <TechStack />
        <ContactSection />
        <PortfolioFooter />
      </motion.main>
    </div>
  );
};

export default Portfolio;
