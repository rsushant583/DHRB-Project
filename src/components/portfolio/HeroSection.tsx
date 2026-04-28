
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, GitBranch, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTypewriter, Cursor } from 'react-simple-typewriter';

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Typewriter effect for different roles
  const [typewriterText] = useTypewriter({
    words: [
      '🚀 Full-Stack Developer',
      '🎨 Creative UI/UX Designer',
      '🤖 AI & Blockchain Enthusiast'
    ],
    loop: true,
    delaySpeed: 2000,
  });

  // Handle mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center pt-20 pb-16 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-primary/20 dark:bg-primary/30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: Math.random() * 3 + 1,
            }}
            animate={{
              x: [
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
              ],
              y: [
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
              ],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 20 + 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Text content */}
          <motion.div 
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient bg-gradient-to-r from-primary to-blue-600 dark:from-blue-400 dark:to-primary bg-clip-text text-transparent">
                Hey, I'm Sushant Rai 👋
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="h-16 mb-6"
            >
              <h2 className="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300">
                {typewriterText}
                <Cursor cursorColor='#3B82F6' />
              </h2>
            </motion.div>

            <motion.p 
              className="text-lg md:text-xl mb-8 text-gray-600 dark:text-gray-400 max-w-lg mx-auto md:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
            >
              Crafting beautiful digital experiences with clean code and innovative solutions. Let's build something amazing together.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
            >
              <Button 
                size="lg" 
                className="group text-base font-medium relative overflow-hidden transition-all duration-300 ease-out"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                <span className="absolute bottom-0 left-0 w-full h-1 bg-white/20 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base font-medium group"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Connect 
                <Wand2 className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
              </Button>
            </motion.div>

            <motion.div 
              className="mt-8 flex items-center justify-center md:justify-start gap-2 text-sm text-gray-500 dark:text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.7 }}
            >
              <GitBranch className="h-4 w-4" />
              <span>Latest commit: Building awesome projects</span>
            </motion.div>
          </motion.div>

          {/* Profile image with parallax effect */}
          <motion.div 
            className="relative flex-1 flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <motion.div 
              className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl"
              style={{
                transform: `translate(${(mousePosition.x - window.innerWidth / 2) / 50}px, ${(mousePosition.y - window.innerHeight / 2) / 50}px)`,
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Sushant Rai" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Decorative elements */}
            <motion.div 
              className="absolute -bottom-4 -right-4 md:bottom-0 md:-right-8 w-24 h-24 rounded-lg bg-blue-500 dark:bg-blue-600 opacity-20 z-[-1]"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.05, 0.95, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div 
              className="absolute -top-4 -left-4 md:-top-8 md:-left-8 w-32 h-32 rounded-full bg-purple-500 dark:bg-purple-600 opacity-10 z-[-1]"
              animate={{ 
                rotate: [0, -10, 10, 0],
                scale: [1, 0.95, 1.05, 1],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.7 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-primary flex justify-center p-1"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div 
            className="w-1.5 h-3 bg-primary rounded-full"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
