
import { Shield, Database, Brain, UserCheck } from 'lucide-react';

const Features = () => {
  return (
    <div className="bg-background section-padding" id="features">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-3 inline-flex items-center px-3 py-1 rounded-full bg-health-50 dark:bg-health-900/20 border border-health-200 dark:border-health-800/50">
            <span className="text-xs font-medium text-health-500 dark:text-health-400">Why Choose DHRB?</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Your Health Data, <span className="text-gradient">Your Control</span>
          </h2>
          <p className="text-muted-foreground">
            We're revolutionizing healthcare data management with cutting-edge technology that puts patients at the center.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            icon={<UserCheck className="h-10 w-10" />}
            title="100% Patient-Controlled"
            description="You decide who can access your medical records, for how long, and what parts they can see."
            iconClass="bg-blue-50 text-blue-500 dark:bg-blue-900/20 dark:text-blue-400"
            hoverClass="hover:border-blue-200 dark:hover:border-blue-900/50 group-hover:text-blue-500"
            delay="0"
          />
          
          <FeatureCard 
            icon={<Shield className="h-10 w-10" />}
            title="Tamper-Proof Security"
            description="Blockchain technology ensures your records cannot be altered, deleted, or accessed without permission."
            iconClass="bg-green-50 text-green-500 dark:bg-green-900/20 dark:text-green-400"
            hoverClass="hover:border-green-200 dark:hover:border-green-900/50 group-hover:text-green-500"
            delay="100"
          />
          
          <FeatureCard 
            icon={<Brain className="h-10 w-10" />}
            title="AI-Powered Insights"
            description="Smart algorithms help analyze your health data, providing valuable insights for better healthcare decisions."
            iconClass="bg-purple-50 text-purple-500 dark:bg-purple-900/20 dark:text-purple-400"
            hoverClass="hover:border-purple-200 dark:hover:border-purple-900/50 group-hover:text-purple-500"
            delay="200"
          />
          
          <FeatureCard 
            icon={<Database className="h-10 w-10" />}
            title="Universal Compatibility"
            description="Seamlessly bridges different healthcare systems, ensuring your records are accessible wherever you go."
            iconClass="bg-amber-50 text-amber-500 dark:bg-amber-900/20 dark:text-amber-400"
            hoverClass="hover:border-amber-200 dark:hover:border-amber-900/50 group-hover:text-amber-500"
            delay="300"
          />
        </div>
      </div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconClass: string;
  hoverClass: string;
  delay: string;
}

const FeatureCard = ({ icon, title, description, iconClass, hoverClass, delay }: FeatureCardProps) => {
  return (
    <div 
      className={`group relative p-6 rounded-xl bg-white dark:bg-slate-900 border border-border shadow-sm hover:shadow-lg transition-all animate-fadeIn animation-delay-${delay} hover:translate-y-[-5px]`}
    >
      <div className="absolute inset-0 rounded-xl opacity-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent group-hover:opacity-100 transition-opacity"></div>
      <div className="relative z-10">
        <div className={`rounded-xl p-3 inline-block mb-5 ${iconClass}`}>
          {icon}
        </div>
        
        <h3 className={`text-xl font-semibold mb-3 transition-colors ${hoverClass}`}>
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Features;
