
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/20 min-h-screen flex items-center">
      <div className="spotlight"></div>
      <div className="container mx-auto section-padding">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="lg:w-1/2 space-y-8 z-10">
            <div className="inline-flex items-center px-3 py-1.5 rounded-full border border-health-200 bg-health-50 dark:bg-health-900/20 dark:border-health-800/50">
              <span className="text-xs font-medium text-health-600 dark:text-health-400">Secure. Decentralized. Intelligent.</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-slideUp">
              Revolutionizing Health Data with <span className="text-gradient">Blockchain & AI</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed animate-slideUp animation-delay-200">
              A secure, patient-controlled bridge connecting your medical records across healthcare providers with the highest level of privacy and data integrity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-slideUp animation-delay-300">
              <Link
                to="/auth"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-health-500 text-white font-medium hover:bg-health-600 transition-colors shadow-lg hover:shadow-health-400/20 group"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-transparent border border-health-200 dark:border-white/10 text-foreground hover:bg-secondary/80 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="lg:w-1/2 relative animate-fadeIn animation-delay-200">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-health-400/20 to-health-600/20 rounded-full blur-3xl animate-pulse opacity-70"></div>
              <div className="relative z-10 bg-white dark:bg-slate-900 shadow-xl rounded-3xl backdrop-blur-sm border border-white/20 dark:border-white/5 p-6 transform hover:rotate-1 transition-transform duration-300 animate-float">
                <div className="absolute -right-10 -top-10 w-20 h-20 bg-health-500/20 rounded-full blur-xl"></div>
                <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-health-400/10 rounded-full blur-xl"></div>
                
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-health-400 to-health-600 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">D</span>
                      </div>
                      <span className="font-semibold">DHRB Interface</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="h-3 w-3 rounded-full bg-red-500"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                      <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="h-5 w-2/3 bg-health-100 dark:bg-slate-800 rounded-md"></div>
                    <div className="h-24 bg-health-50 dark:bg-slate-800/60 rounded-lg flex items-center justify-center border border-health-100 dark:border-slate-700">
                      <div className="text-center space-y-2">
                        <div className="inline-block p-3 rounded-full bg-health-100 dark:bg-slate-700">
                          <svg className="h-8 w-8 text-health-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <p className="text-sm text-muted-foreground">Your secure health records</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-16 bg-health-50 dark:bg-slate-800/60 rounded-lg p-3 flex items-center border border-health-100 dark:border-slate-700">
                        <div className="h-6 w-6 rounded-full bg-health-100 dark:bg-slate-700 mr-2"></div>
                        <div className="space-y-1.5">
                          <div className="h-2.5 w-16 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                          <div className="h-2.5 w-10 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                        </div>
                      </div>
                      <div className="h-16 bg-health-50 dark:bg-slate-800/60 rounded-lg p-3 flex items-center border border-health-100 dark:border-slate-700">
                        <div className="h-6 w-6 rounded-full bg-health-100 dark:bg-slate-700 mr-2"></div>
                        <div className="space-y-1.5">
                          <div className="h-2.5 w-16 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                          <div className="h-2.5 w-10 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <div className="h-9 w-24 bg-health-500 rounded-md"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute top-10 -left-10 bg-white dark:bg-slate-800 shadow-lg rounded-2xl w-28 h-28 p-3 animate-float animation-delay-300 border border-white/20 dark:border-white/5">
                <div className="h-3 w-3/4 bg-health-100 dark:bg-slate-700 rounded-sm mb-2"></div>
                <div className="h-12 w-full bg-health-50 dark:bg-slate-700/50 rounded-md flex items-center justify-center">
                  <svg className="h-6 w-6 text-health-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div className="flex justify-between mt-2">
                  <div className="h-2.5 w-8 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                  <div className="h-2.5 w-8 bg-health-500 rounded-sm"></div>
                </div>
              </div>

              <div className="absolute bottom-10 -right-10 bg-white dark:bg-slate-800 shadow-lg rounded-2xl w-32 h-20 p-3 animate-float animation-delay-500 border border-white/20 dark:border-white/5">
                <div className="flex justify-between mb-2">
                  <div className="h-2.5 w-12 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                  <div className="h-5 w-5 rounded-full bg-health-500 flex items-center justify-center">
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 w-full bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                  <div className="h-2 w-3/4 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                  <div className="h-2 w-1/2 bg-health-100 dark:bg-slate-700 rounded-sm"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 animate-slideUp animation-delay-500">
          <StatCard value="10,000+" label="Secured Records" />
          <StatCard value="99.9%" label="Uptime" />
          <StatCard value="256-bit" label="Encryption" />
          <StatCard value="100%" label="Patient Control" />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ value, label }: { value: string; label: string }) => {
  return (
    <div className="text-center p-6 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/5 hover:border-health-200 dark:hover:border-health-900/30 transition-colors">
      <div className="text-2xl md:text-3xl font-bold mb-2 text-gradient">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
};

export default Hero;
