
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

type TimelineItem = {
  id: number;
  type: 'education' | 'experience' | 'certification';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string[];
};

const timelineData: TimelineItem[] = [
  {
    id: 1,
    type: 'education',
    title: 'Master of Computer Science',
    organization: 'Stanford University',
    location: 'California, USA',
    period: '2019 - 2021',
    description: [
      'Specialized in Artificial Intelligence and Machine Learning',
      'Graduated with Distinction (GPA: 3.92/4.0)',
      'Teaching Assistant for Advanced Algorithms course'
    ]
  },
  {
    id: 2,
    type: 'experience',
    title: 'Senior Full Stack Developer',
    organization: 'TechVision Inc.',
    location: 'San Francisco, USA',
    period: '2021 - Present',
    description: [
      'Lead developer for the company\'s flagship product, increasing user engagement by 45%',
      'Implemented CI/CD pipeline reducing deployment time by 70%',
      'Mentored junior developers and conducted technical interviews'
    ]
  },
  {
    id: 3,
    type: 'education',
    title: 'Bachelor of Technology',
    organization: 'Indian Institute of Technology',
    location: 'Delhi, India',
    period: '2015 - 2019',
    description: [
      'Computer Science and Engineering',
      'Graduated with First Class Honors',
      'Published research paper on Blockchain applications in Healthcare'
    ]
  },
  {
    id: 4,
    type: 'experience',
    title: 'Software Engineer Intern',
    organization: 'Google',
    location: 'Mountain View, USA',
    period: 'Summer 2018',
    description: [
      'Worked with the Android System UI team',
      'Developed and implemented new notification features',
      'Collaborated with UX designers to improve user experience'
    ]
  },
  {
    id: 5,
    type: 'certification',
    title: 'AWS Certified Solutions Architect',
    organization: 'Amazon Web Services',
    location: 'Online',
    period: 'Jan 2022',
    description: [
      'Professional level certification',
      'Expertise in designing distributed systems on AWS'
    ]
  },
  {
    id: 6,
    type: 'certification',
    title: 'TensorFlow Developer Certificate',
    organization: 'Google',
    location: 'Online',
    period: 'June 2021',
    description: [
      'Skills in developing ML models with TensorFlow',
      'Specialization in computer vision and NLP applications'
    ]
  }
];

const getIconForType = (type: string) => {
  switch (type) {
    case 'education':
      return <GraduationCap className="h-6 w-6" />;
    case 'experience':
      return <Briefcase className="h-6 w-6" />;
    case 'certification':
      return <Award className="h-6 w-6" />;
    default:
      return <Briefcase className="h-6 w-6" />;
  }
};

const getColorForType = (type: string) => {
  switch (type) {
    case 'education':
      return 'bg-blue-500 dark:bg-blue-600';
    case 'experience':
      return 'bg-purple-500 dark:bg-purple-600';
    case 'certification':
      return 'bg-green-500 dark:bg-green-600';
    default:
      return 'bg-gray-500 dark:bg-gray-600';
  }
};

const Timeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <section id="timeline" className="py-24 bg-white dark:bg-gray-950" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & Experience</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A chronological journey through my academic and professional growth
          </p>
        </motion.div>

        <motion.div
          style={{ opacity, scale }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 transform md:-translate-x-1/2" />

          {/* Timeline Items */}
          {timelineData.map((item, index) => (
            <motion.div 
              key={item.id}
              className={`relative flex flex-col md:flex-row gap-8 items-start mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Timeline icon */}
              <div className="absolute left-0 md:left-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-gray-800 border-4 border-gray-200 dark:border-gray-700 transform translate-x-0 md:-translate-x-1/2 z-10">
                <div className={`flex items-center justify-center w-6 h-6 rounded-full ${getColorForType(item.type)} text-white`}>
                  {getIconForType(item.type)}
                </div>
              </div>

              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-1/2 ${
                index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
              }`}>
                <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className={`inline-block px-3 py-1 text-sm font-medium rounded-full mb-2 ${
                    item.type === 'education' 
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100' 
                      : item.type === 'experience'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100'
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
                  }`}>
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 mb-3 text-gray-600 dark:text-gray-400">
                    <span className="font-medium">{item.organization}</span>
                    <span className="hidden md:inline-block">•</span>
                    <span>{item.location}</span>
                  </div>
                  
                  <div className="text-sm font-medium text-primary mb-4">
                    {item.period}
                  </div>
                  
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    {item.description.map((point, i) => (
                      <li key={i} className="text-sm">{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
