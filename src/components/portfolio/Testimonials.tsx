
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "TechCorp Inc.",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    quote: "Sushant's attention to detail and ability to translate complex requirements into elegant solutions is remarkable. His work on our dashboard redesign exceeded our expectations and increased user engagement significantly.",
    rating: 5
  },
  {
    id: 2,
    name: "David Chen",
    role: "CTO",
    company: "StartUp Ventures",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    quote: "We hired Sushant for a complex blockchain project, and he delivered exceptional results. His technical expertise and problem-solving approach made a challenging project seem effortless. Would definitely work with him again!",
    rating: 5
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Design Lead",
    company: "Creative Solutions",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
    quote: "As a designer, I appreciate developers who respect the design vision while providing technical insights. Sushant is that rare developer who enhances designs through implementation, suggesting thoughtful improvements that elevate the end product.",
    rating: 4
  },
  {
    id: 4,
    name: "Michael Williams",
    role: "Project Manager",
    company: "Enterprise Systems",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote: "Sushant completed our project ahead of schedule and under budget. His communication was clear throughout the process, and he was always willing to go the extra mile to ensure everything worked perfectly.",
    rating: 5
  }
];

const Testimonials = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What People Say</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Feedback from clients and colleagues I've had the pleasure to work with
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2 pl-4">
                  <motion.div 
                    className="h-full p-6 md:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name} 
                          className="w-14 h-14 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700" 
                        />
                        <div>
                          <h3 className="font-bold text-lg">{testimonial.name}</h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">
                            {testimonial.role}, {testimonial.company}
                          </p>
                        </div>
                      </div>
                      <Quote className="text-primary opacity-20 h-10 w-10" />
                    </div>
                    
                    <blockquote className="mb-6 text-gray-700 dark:text-gray-300 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    
                    <div className="flex items-center">
                      {[...Array(5)].map((_, index) => (
                        <Star 
                          key={index} 
                          size={16} 
                          className={index < testimonial.rating 
                            ? "fill-yellow-400 text-yellow-400" 
                            : "text-gray-300 dark:text-gray-600"
                          } 
                        />
                      ))}
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-8 gap-2">
              <CarouselPrevious className="relative static transform-none left-0 right-0 mr-2" />
              <CarouselNext className="relative static transform-none left-0 right-0" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
