import { motion } from 'framer-motion';
import { Shield, Lock, Brain, Upload, FileCheck, UserCheck, Database, Search, Bell } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Features = () => {
  const navigate = useNavigate();

  // Animation variants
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

  const featureCategories = [
    {
      id: "security",
      name: "Security & Privacy",
      features: [
        {
          title: "Patient-Controlled Access",
          description: "Full control over who can view your medical records with granular permission settings.",
          icon: <Shield className="h-6 w-6" />
        },
        {
          title: "AES-256 Encryption",
          description: "Military-grade encryption for all medical data stored on our platform.",
          icon: <Lock className="h-6 w-6" />
        },
        {
          title: "Zero-Knowledge Proofs",
          description: "Verify identity without revealing sensitive information through advanced cryptography.",
          icon: <Database className="h-6 w-6" />
        }
      ]
    },
    {
      id: "ai",
      name: "AI Capabilities",
      features: [
        {
          title: "OCR Document Processing",
          description: "Convert handwritten prescriptions and medical notes into digital text automatically.",
          icon: <FileCheck className="h-6 w-6" />
        },
        {
          title: "Medical Insights",
          description: "AI analysis of your health records to provide personalized health insights and trends.",
          icon: <Brain className="h-6 w-6" />
        },
        {
          title: "Fraud Detection",
          description: "Identify suspicious patterns and anomalies in health records to prevent medical fraud.",
          icon: <Search className="h-6 w-6" />
        }
      ]
    },
    {
      id: "blockchain",
      name: "Blockchain Technology",
      features: [
        {
          title: "Smart Contract Permissions",
          description: "Transparent and immutable permission system powered by Ethereum blockchain.",
          icon: <UserCheck className="h-6 w-6" />
        },
        {
          title: "Decentralized Storage",
          description: "Medical records stored securely on decentralized networks like IPFS for reliability.",
          icon: <Upload className="h-6 w-6" />
        },
        {
          title: "Real-time Notifications",
          description: "Instant alerts when doctors request access to your medical records.",
          icon: <Bell className="h-6 w-6" />
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <section className="py-20 mt-16 bg-gradient-to-r from-health-600 to-health-400 dark:from-health-900 dark:to-health-700">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Powerful Features for Secure Health Data
            </h1>
            <p className="text-xl text-white/80 mb-8">
              DHRB combines blockchain security, AI processing, and user-friendly design to revolutionize health record management.
            </p>
            <Button 
              onClick={() => navigate('/auth')}
              size="lg" 
              className="bg-white text-health-600 hover:bg-white/90 text-lg font-medium px-8"
            >
              Get Started
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Tabs Section */}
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
              Explore Our Features
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Discover how DHRB's innovative features can transform your healthcare experience
            </motion.p>
          </div>

          <Tabs defaultValue="security" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              {featureCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {featureCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-3 gap-8"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {category.features.map((feature, index) => (
                    <motion.div 
                      key={index}
                      className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-border relative"
                      variants={itemVariants}
                    >
                      <div className="absolute -top-5 right-5 h-14 w-14 bg-health-500 rounded-full flex items-center justify-center text-white">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-4 pt-4">{feature.title}</h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience DHRB?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of patients and healthcare providers already using our platform
              for secure, patient-controlled health records management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate('/auth')}
                size="lg" 
                className="text-lg px-8"
              >
                Sign Up Now
              </Button>
              <Button 
                onClick={() => navigate('/contact')}
                size="lg" 
                variant="outline"
                className="text-lg px-8"
              >
                Contact Support
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Features;
