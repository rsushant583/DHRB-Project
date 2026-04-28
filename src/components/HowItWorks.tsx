
import { Upload, ShieldCheck, UserCheck, FileText } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Upload className="h-8 w-8" />,
      title: "Upload Medical Records",
      description: "Securely upload your health records to the decentralized platform",
      color: "from-blue-400 to-blue-600",
      iconBg: "bg-blue-50 dark:bg-blue-900/20 text-blue-500 dark:text-blue-400",
      delay: "0"
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: "Blockchain Encryption",
      description: "Records are encrypted and secured on the blockchain network",
      color: "from-green-400 to-green-600",
      iconBg: "bg-green-50 dark:bg-green-900/20 text-green-500 dark:text-green-400",
      delay: "100"
    },
    {
      icon: <UserCheck className="h-8 w-8" />,
      title: "Doctor Request & Approval",
      description: "Healthcare providers request access, you approve or deny",
      color: "from-amber-400 to-amber-600",
      iconBg: "bg-amber-50 dark:bg-amber-900/20 text-amber-500 dark:text-amber-400",
      delay: "200"
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Secure Viewing",
      description: "Approved providers can securely view your records",
      color: "from-purple-400 to-purple-600",
      iconBg: "bg-purple-50 dark:bg-purple-900/20 text-purple-500 dark:text-purple-400",
      delay: "300"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-secondary/30 to-background section-padding" id="how-it-works">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-3 inline-flex items-center px-3 py-1 rounded-full bg-health-50 dark:bg-health-900/20 border border-health-200 dark:border-health-800/50">
            <span className="text-xs font-medium text-health-500 dark:text-health-400">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, Secure, <span className="text-gradient">Patient-First</span>
          </h2>
          <p className="text-muted-foreground">
            Our platform bridges the gap between healthcare providers while keeping you in complete control of your medical data.
          </p>
        </div>

        <div className="relative">
          {/* Background line connecting the steps */}
          <div className="hidden lg:block absolute left-1/2 top-12 h-[calc(100%-96px)] w-1 -translate-x-1/2 bg-gradient-to-b from-health-200 to-health-300 dark:from-health-800/30 dark:to-health-700/30 rounded-full"></div>
          
          <div className="space-y-8 lg:space-y-0 relative z-10">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16 animate-fadeIn animation-delay-${step.delay}`}
              >
                <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-border shadow-sm hover:shadow-lg transition-all relative overflow-hidden group">
                    <div className="absolute inset-0 opacity-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent group-hover:opacity-100 transition-opacity"></div>
                    
                    <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${step.color} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300`}></div>
                    
                    <div className="relative z-10">
                      <div className={`inline-flex items-center justify-center ${step.iconBg} p-3 rounded-xl mb-4`}>
                        {step.icon}
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-3">
                        {step.title}
                      </h3>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="w-full lg:w-1/2 relative">
                  {/* Center circle for desktop */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 bg-white dark:bg-health-900 border-4 border-health-400 dark:border-health-700 rounded-full items-center justify-center shadow-lg">
                    <span className="font-bold text-health-600 dark:text-health-400">{index + 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
