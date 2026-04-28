
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import { Shield, Lock, Brain, Upload, FileCheck, UserCheck } from 'lucide-react';
import { Button } from '../components/ui/button';

// Animation variants for staggered children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { 
      type: "spring", 
      stiffness: 100 
    }
  }
};

const statsVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.6
    }
  }
};

const statItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { 
      type: "spring", 
      stiffness: 100
    }
  }
};

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleGetStarted = () => {
    navigate('/auth');
  };

  // Stats for animated counters
  const [stats, setStats] = useState({
    records: 0,
    security: 0,
    hospitals: 0,
    uptime: 0
  });

  useEffect(() => {
    // Animate stats counting up
    if (isLoaded) {
      const interval = setInterval(() => {
        setStats(prev => ({
          records: prev.records < 10000 ? prev.records + 500 : 10000,
          security: prev.security < 99.9 ? prev.security + 5 : 99.9,
          hospitals: prev.hospitals < 120 ? prev.hospitals + 6 : 120,
          uptime: prev.uptime < 99.98 ? prev.uptime + 5 : 99.98
        }));
      }, 50);

      // Clear interval when counts reach their target
      if (stats.records === 10000 && stats.security === 99.9 && 
          stats.hospitals === 120 && stats.uptime === 99.98) {
        clearInterval(interval);
      }

      return () => clearInterval(interval);
    }
  }, [isLoaded, stats]);

  return (
    <div className={`min-h-screen bg-background transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Navbar />
      <Hero />
      
      {/* Custom animated statistics section */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-health-600 to-health-400 dark:from-health-900 dark:to-health-700"
        initial="hidden"
        animate="visible"
        variants={statsVariants}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div 
              className="text-center text-white p-6 rounded-xl backdrop-blur-md bg-white/10"
              variants={statItemVariants}
            >
              <h3 className="text-4xl font-bold mb-2">{stats.records.toLocaleString()}</h3>
              <p className="uppercase text-sm tracking-wider">Health Records Secured</p>
            </motion.div>
            
            <motion.div 
              className="text-center text-white p-6 rounded-xl backdrop-blur-md bg-white/10"
              variants={statItemVariants}
            >
              <h3 className="text-4xl font-bold mb-2">{stats.security.toFixed(1)}%</h3>
              <p className="uppercase text-sm tracking-wider">Security Level</p>
            </motion.div>
            
            <motion.div 
              className="text-center text-white p-6 rounded-xl backdrop-blur-md bg-white/10"
              variants={statItemVariants}
            >
              <h3 className="text-4xl font-bold mb-2">{stats.hospitals}</h3>
              <p className="uppercase text-sm tracking-wider">Connected Hospitals</p>
            </motion.div>
            
            <motion.div 
              className="text-center text-white p-6 rounded-xl backdrop-blur-md bg-white/10"
              variants={statItemVariants}
            >
              <h3 className="text-4xl font-bold mb-2">{stats.uptime.toFixed(2)}%</h3>
              <p className="uppercase text-sm tracking-wider">System Uptime</p>
            </motion.div>
          </div>
        </div>
      </motion.section>
      
      {/* Why DHRB Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Why Choose DHRB?
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Secure, transparent, and patient-controlled health data management powered by blockchain technology
            </motion.p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-border relative"
              variants={itemVariants}
            >
              <div className="absolute -top-5 right-5 h-14 w-14 bg-health-500 rounded-full flex items-center justify-center text-white">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 pt-4">100% Patient-Controlled Data</h3>
              <p className="text-muted-foreground">
                You decide who can access your health records. Grant or revoke permissions at any time with a simple interface.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-border relative"
              variants={itemVariants}
            >
              <div className="absolute -top-5 right-5 h-14 w-14 bg-health-500 rounded-full flex items-center justify-center text-white">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 pt-4">Tamper-Proof Blockchain Security</h3>
              <p className="text-muted-foreground">
                All records are cryptographically secured on the blockchain, making them immutable and protected from unauthorized changes.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-border relative"
              variants={itemVariants}
            >
              <div className="absolute -top-5 right-5 h-14 w-14 bg-health-500 rounded-full flex items-center justify-center text-white">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 pt-4">AI-Powered Health Insights</h3>
              <p className="text-muted-foreground">
                Get personalized health insights and recommendations based on your medical history through advanced AI analysis.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
      
      {/* How It Works flowchart */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              How It Works
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              A seamless and secure process for managing your health records
            </motion.p>
          </div>
          
          <div className="relative max-w-5xl mx-auto">
            {/* Connecting line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-health-200 dark:bg-health-800/50 -translate-y-1/2 z-0 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              <motion.div 
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="h-20 w-20 bg-white dark:bg-slate-900 rounded-full shadow-lg border border-border flex items-center justify-center mb-4">
                  <Upload className="h-10 w-10 text-health-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Upload Records</h3>
                <p className="text-sm text-muted-foreground">
                  Securely upload your health records directly to the blockchain
                </p>
              </motion.div>
              
              <motion.div 
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="h-20 w-20 bg-white dark:bg-slate-900 rounded-full shadow-lg border border-border flex items-center justify-center mb-4">
                  <Shield className="h-10 w-10 text-health-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Secure Storage</h3>
                <p className="text-sm text-muted-foreground">
                  Records are encrypted and stored on a tamper-proof blockchain
                </p>
              </motion.div>
              
              <motion.div 
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="h-20 w-20 bg-white dark:bg-slate-900 rounded-full shadow-lg border border-border flex items-center justify-center mb-4">
                  <UserCheck className="h-10 w-10 text-health-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Doctor Requests</h3>
                <p className="text-sm text-muted-foreground">
                  Healthcare providers request access to specific records
                </p>
              </motion.div>
              
              <motion.div 
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <div className="h-20 w-20 bg-white dark:bg-slate-900 rounded-full shadow-lg border border-border flex items-center justify-center mb-4">
                  <FileCheck className="h-10 w-10 text-health-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Patient Approval</h3>
                <p className="text-sm text-muted-foreground">
                  You approve access, maintaining full control of your data
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      <Features />
      <HowItWorks />
      <Testimonials />
      
      {/* Call to Action */}
      <section className="py-20 bg-health-500 dark:bg-health-700">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Join the Future of Secure Health Records
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Take control of your health data today with our blockchain-powered platform.
              Secure, transparent, and always at your fingertips.
            </p>
            <Button 
              onClick={handleGetStarted}
              size="lg" 
              className="bg-white text-health-600 hover:bg-white/90 text-lg font-medium px-8"
            >
              Get Started
            </Button>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
