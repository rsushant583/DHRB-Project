
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type Project = {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "AI Vision Assistant",
    description: "A smart assistant that uses computer vision to help users with daily tasks",
    category: "AI Projects",
    image: "https://images.unsplash.com/photo-1680582839691-d7c565554dd3?q=80&w=1760&auto=format&fit=crop",
    technologies: ["React", "TensorFlow.js", "OpenCV", "TypeScript"],
    liveUrl: "https://ai-vision.example.com",
    githubUrl: "https://github.com/sushantrai/ai-vision"
  },
  {
    id: 2,
    title: "NFT Marketplace",
    description: "A decentralized platform for trading unique digital collectibles",
    category: "Blockchain",
    image: "https://images.unsplash.com/photo-1645378999488-63138abdecd4?q=80&w=1770&auto=format&fit=crop",
    technologies: ["Next.js", "Solidity", "Ethers.js", "IPFS"],
    liveUrl: "https://nft-market.example.com",
    githubUrl: "https://github.com/sushantrai/nft-marketplace"
  },
  {
    id: 3,
    title: "E-commerce Dashboard",
    description: "Admin dashboard for managing products, orders and customers",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1661347334008-da5448d2a9a1?q=80&w=1770&auto=format&fit=crop",
    technologies: ["React", "Node.js", "MongoDB", "Chart.js"],
    liveUrl: "https://admin.example.com",
    githubUrl: "https://github.com/sushantrai/ecommerce-dashboard"
  },
  {
    id: 4,
    title: "Finance App UI Kit",
    description: "A comprehensive UI kit for financial applications with 100+ components",
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1770&auto=format&fit=crop",
    technologies: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
    liveUrl: "https://uikit.example.com",
    githubUrl: "https://github.com/sushantrai/finance-ui-kit"
  },
  {
    id: 5,
    title: "Smart Home App",
    description: "IoT application for controlling smart home devices with voice commands",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1558002038-1055952a6c91?q=80&w=1770&auto=format&fit=crop",
    technologies: ["React Native", "Node.js", "WebSockets", "TensorFlow"],
    liveUrl: "https://smarthome.example.com",
    githubUrl: "https://github.com/sushantrai/smart-home"
  },
  {
    id: 6,
    title: "Sentiment Analysis Tool",
    description: "NLP-based tool for analyzing customer feedback and social media mentions",
    category: "AI Projects",
    image: "https://images.unsplash.com/photo-1596374020673-92dad0d1a31c?q=80&w=1770&auto=format&fit=crop",
    technologies: ["Python", "Flask", "BERT", "D3.js"],
    liveUrl: "https://sentiment.example.com",
    githubUrl: "https://github.com/sushantrai/sentiment-analysis"
  }
];

const categories = ["All", "Web Apps", "AI Projects", "Blockchain", "UI/UX"];

const ProjectsShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore my latest work across different technologies and domains. Each project represents my passion for clean code and innovative solutions.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <Button
              key={index}
              variant={selectedCategory === category ? "default" : "outline"}
              className={`rounded-full px-6 py-2 ${
                selectedCategory === category 
                  ? '' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="relative group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <Card className="overflow-hidden h-full border-0 bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <div className="flex gap-2">
                        <motion.a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-primary/80 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Eye size={18} />
                        </motion.a>
                        <motion.a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-gray-800/80 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Github size={18} />
                        </motion.a>
                      </div>
                    </div>
                    
                    <div className="absolute top-3 right-3 bg-primary/90 text-white text-xs font-medium px-2 py-1 rounded">
                      {project.category}
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, index) => (
                        <span 
                          key={index} 
                          className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full px-2 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      View Project <ExternalLink size={14} className="ml-1" />
                    </a>
                  </CardContent>
                </Card>
                
                {/* Decorative element */}
                <motion.div
                  className="absolute -z-10 inset-0 bg-primary/20 rounded-xl"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: hoveredProject === project.id ? 0.5 : 0,
                    x: hoveredProject === project.id ? 8 : 0,
                    y: hoveredProject === project.id ? 8 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
