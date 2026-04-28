
import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Badge } from '@/components/ui/badge';

type Skill = {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'blockchain' | 'ai' | 'design';
};

const skills: Skill[] = [
  // Frontend
  { name: 'React.js', level: 95, category: 'frontend' },
  { name: 'Next.js', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 85, category: 'frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'frontend' },
  { name: 'JavaScript', level: 95, category: 'frontend' },
  { name: 'Framer Motion', level: 80, category: 'frontend' },
  { name: 'HTML/CSS', level: 95, category: 'frontend' },
  
  // Backend
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Express.js', level: 80, category: 'backend' },
  { name: 'MongoDB', level: 75, category: 'backend' },
  { name: 'PostgreSQL', level: 80, category: 'backend' },
  { name: 'GraphQL', level: 70, category: 'backend' },
  { name: 'REST API', level: 90, category: 'backend' },
  
  // Blockchain
  { name: 'Solidity', level: 80, category: 'blockchain' },
  { name: 'Web3.js', level: 75, category: 'blockchain' },
  { name: 'Ethers.js', level: 80, category: 'blockchain' },
  { name: 'Smart Contracts', level: 85, category: 'blockchain' },
  
  // AI/ML
  { name: 'TensorFlow', level: 70, category: 'ai' },
  { name: 'Python', level: 85, category: 'ai' },
  { name: 'Machine Learning', level: 75, category: 'ai' },
  { name: 'NLP', level: 65, category: 'ai' },
  
  // Design
  { name: 'Figma', level: 80, category: 'design' },
  { name: 'Adobe XD', level: 75, category: 'design' },
  { name: 'UI/UX', level: 85, category: 'design' },
  { name: 'Responsive Design', level: 90, category: 'design' },
];

const categories = [
  { id: 'frontend', name: 'Frontend', colorClass: 'from-blue-500 to-cyan-400' },
  { id: 'backend', name: 'Backend', colorClass: 'from-purple-500 to-indigo-500' },
  { id: 'blockchain', name: 'Blockchain', colorClass: 'from-orange-500 to-amber-400' },
  { id: 'ai', name: 'AI/ML', colorClass: 'from-green-500 to-emerald-400' },
  { id: 'design', name: 'Design', colorClass: 'from-pink-500 to-rose-400' },
];

const TechStack = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className="py-24 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tech Stack & Skills</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid gap-8"
        >
          {categories.map((category) => (
            <motion.div 
              key={category.id}
              variants={fadeInVariants}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <h3 className="text-xl font-bold">{category.name}</h3>
                <div className={`h-1 flex-grow rounded-full bg-gradient-to-r ${category.colorClass}`}></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {skills
                  .filter(skill => skill.category === category.id)
                  .map((skill, index) => (
                    <motion.div
                      key={`${category.id}-${index}`}
                      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                      className="bg-gray-50 dark:bg-gray-900 p-5 rounded-lg relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-lg">{skill.name}</h4>
                        <Badge variant="outline" className="bg-gray-100 dark:bg-gray-800">
                          {skill.level}%
                        </Badge>
                      </div>
                      
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full rounded-full bg-gradient-to-r ${category.colorClass}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
