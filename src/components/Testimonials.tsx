
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Dr. Sarah Johnson",
    role: "Cardiologist",
    quote: "DHRB has transformed how I access patient history. The secure interface gives me exactly what I need while respecting patient privacy. It's the future of medical record management.",
    avatar: "SJ"
  },
  {
    name: "Michael Chen",
    role: "Patient",
    quote: "For the first time, I feel in control of my medical data. I can share my records with specialists without the usual paperwork chaos, and I know exactly who has viewed my information.",
    avatar: "MC"
  },
  {
    name: "Dr. Robert Williams",
    role: "Hospital Administrator",
    quote: "The blockchain technology behind DHRB ensures data integrity like never before. We've eliminated record discrepancies and significantly improved our interoperability with other institutions.",
    avatar: "RW"
  },
  {
    name: "Emma Rodriguez",
    role: "Patient Advocate",
    quote: "DHRB embodies what we've been fighting for - putting patients at the center of their healthcare journey with full transparency and control over personal medical data.",
    avatar: "ER"
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const next = () => {
    setCurrent((current + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };

  // Autoplay functionality
  useEffect(() => {
    if (!autoplay) return;
    
    const interval = setInterval(() => {
      next();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [current, autoplay]);

  // Pause autoplay on hover
  const handleMouseEnter = () => setAutoplay(false);
  const handleMouseLeave = () => setAutoplay(true);

  return (
    <div className="bg-background section-padding" id="testimonials">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-3 inline-flex items-center px-3 py-1 rounded-full bg-health-50 dark:bg-health-900/20 border border-health-200 dark:border-health-800/50">
            <span className="text-xs font-medium text-health-500 dark:text-health-400">Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by <span className="text-gradient">Healthcare Professionals</span>
          </h2>
          <p className="text-muted-foreground">
            See what patients and healthcare providers are saying about their experience with DHRB.
          </p>
        </div>

        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="min-w-full px-4">
                  <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-md border border-border">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-health-400 to-health-600 flex items-center justify-center text-white text-xl font-bold">
                          {testimonial.avatar}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <svg className="h-8 w-8 text-health-200 dark:text-health-800 mb-4" fill="currentColor" viewBox="0 0 32 32">
                          <path d="M10 8c-2.2 0-4 1.8-4 4v2c0 2.2 1.8 4 4 4 0 0-1 4.3-4 8h2c4-5 4-10 4-12 0-2.2-1.8-4-4-4zM20 8c-2.2 0-4 1.8-4 4v2c0 2.2 1.8 4 4 4 0 0-1 4.3-4 8h2c4-5 4-10 4-12 0-2.2-1.8-4-4-4z" />
                        </svg>
                        
                        <p className="text-lg italic mb-6 leading-relaxed text-foreground/90">
                          "{testimonial.quote}"
                        </p>
                        
                        <div>
                          <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <button 
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:-translate-x-4 h-10 w-10 rounded-full bg-white dark:bg-slate-800 border border-border shadow-md flex items-center justify-center text-foreground hover:bg-secondary transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <button 
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-4 h-10 w-10 rounded-full bg-white dark:bg-slate-800 border border-border shadow-md flex items-center justify-center text-foreground hover:bg-secondary transition-colors z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all ${
                  current === index 
                    ? 'w-8 bg-health-500' 
                    : 'w-2 bg-health-200 dark:bg-health-800'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
