
import { motion } from 'framer-motion';
import { Linkedin, Github, Twitter, Instagram, Mail } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const SocialBar = () => {
  const socialLinks = [
    { 
      name: 'LinkedIn', 
      icon: <Linkedin size={18} />, 
      url: 'https://linkedin.com/in/sushantrai', 
      color: 'hover:bg-blue-500' 
    },
    { 
      name: 'GitHub', 
      icon: <Github size={18} />, 
      url: 'https://github.com/sushantrai', 
      color: 'hover:bg-gray-700'
    },
    { 
      name: 'Twitter', 
      icon: <Twitter size={18} />, 
      url: 'https://twitter.com/sushantrai', 
      color: 'hover:bg-sky-500'
    },
    { 
      name: 'Instagram', 
      icon: <Instagram size={18} />, 
      url: 'https://instagram.com/sushantrai', 
      color: 'hover:bg-pink-600'
    },
    { 
      name: 'Email', 
      icon: <Mail size={18} />, 
      url: 'mailto:contact@sushantrai.com',
      color: 'hover:bg-green-500',
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        navigator.clipboard.writeText('contact@sushantrai.com');
        toast({
          title: "Email copied to clipboard",
          description: "contact@sushantrai.com",
        });
      }
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <motion.div 
      className="fixed left-6 top-1/2 transform -translate-y-1/2 z-50 hidden md:flex flex-col gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {socialLinks.map((link, index) => (
        <motion.a
          key={index}
          href={link.url}
          aria-label={link.name}
          onClick={link.onClick}
          target={link.onClick ? '_self' : '_blank'} 
          rel="noopener noreferrer"
          className={`w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 shadow-md ${link.color} hover:text-white transition-all duration-300 hover:scale-110`}
          variants={itemVariants}
          whileHover={{ 
            y: -2,
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.9 }}
        >
          {link.icon}
        </motion.a>
      ))}
    </motion.div>
  );
};

export default SocialBar;
