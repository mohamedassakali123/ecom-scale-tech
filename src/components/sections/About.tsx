import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";
import { ArrowDown } from "lucide-react";

export const About = () => {
  const steps = [
    { title: "Data", desc: "Pipeline Setup & Tracking" },
    { title: "Analysis", desc: "BI & Predictive Modeling" },
    { title: "Automation", desc: "RPA & Workflows" },
    { title: "Optimization", desc: "Media Buying Scaling" },
    { title: "Growth", desc: "Sustainable ROI" }
  ];

  return (
    <section id="approach" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle
          title={<span>Our <span className="text-gradient">Approach</span></span>}
          subtitle="We bridge the gap between Data Engineering, Media Buying, and Business Intelligence to architect predictable growth engines."
        />

        <div className="mt-16 flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col md:flex-row items-center w-full md:w-auto"
            >
              <div className="flex flex-col items-center text-center p-6 glass rounded-2xl w-full md:w-40 relative group hover:border-primary/50 transition-colors">
                <span className="text-4xl font-bold text-white/5 absolute -top-4 -right-4 transition-colors">0{index + 1}</span>
                <h3 className="text-lg font-bold mb-2 text-white">{step.title}</h3>
                <p className="text-xs text-muted">{step.desc}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="my-4 md:my-0 md:mx-2 flex justify-center text-primary/50">
                  <ArrowDown className="md:-rotate-90 w-6 h-6 animate-pulse" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
