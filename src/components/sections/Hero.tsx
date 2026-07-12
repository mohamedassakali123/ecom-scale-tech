import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { ArrowRight, Activity, Database, Zap } from "lucide-react";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, staggerChildren: 0.2 }}
          className="max-w-2xl"
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6 text-xs font-semibold text-secondary"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            Data Engineering • Media Buying • Automation
          </motion.div>
          
          <motion.h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight">
            Engineering Scalable E-commerce Growth Through <span className="text-gradient">Data & Performance</span>
          </motion.h1>
          
          <motion.p className="text-lg md:text-xl text-muted mb-8 leading-relaxed max-w-xl">
            We help e-commerce brands optimize advertising, automate operations and leverage data to improve profitability and accelerate sustainable growth.
          </motion.p>
          
          <motion.div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="group">
              Analyze My Infrastructure
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              Explore Services
            </Button>
          </motion.div>
        </motion.div>

        {/* Abstract Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative h-[500px] lg:h-[600px] hidden lg:block"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Abstract Floating UI Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] right-[10%] p-6 rounded-2xl bg-surface/80 backdrop-blur-xl border border-white/10 shadow-2xl"
            >
              <Activity className="w-8 h-8 text-secondary mb-4" />
              <div className="h-2 w-24 bg-white/10 rounded mb-2"></div>
              <div className="h-2 w-16 bg-white/10 rounded"></div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[20%] left-[5%] p-6 rounded-2xl bg-surface/80 backdrop-blur-xl border border-white/10 shadow-2xl"
            >
              <Database className="w-8 h-8 text-primary mb-4" />
              <div className="flex gap-2 mb-2">
                <div className="h-8 w-8 rounded-full bg-white/5"></div>
                <div className="h-8 w-8 rounded-full bg-white/5"></div>
              </div>
              <div className="h-2 w-20 bg-white/10 rounded"></div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-[40%] left-[20%] p-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-3xl border border-white/10 flex items-center justify-center shadow-2xl"
            >
              <Zap className="w-12 h-12 text-white" />
            </motion.div>

            {/* Connecting lines */}
            <svg className="absolute inset-0 w-full h-full -z-10" style={{ pointerEvents: 'none' }}>
              <path d="M150,300 C250,200 350,400 450,200" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <circle cx="150" cy="300" r="4" fill="#38BDF8" />
              <circle cx="450" cy="200" r="4" fill="#2563EB" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
