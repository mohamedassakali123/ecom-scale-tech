import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";

export const Process = () => {
  const steps = [
    { title: "Discovery", desc: "Understanding your current ecosystem, bottlenecks, and growth targets." },
    { title: "Audit", desc: "Deep dive into your data pipelines, media buying accounts, and operations." },
    { title: "Strategy", desc: "Engineering a customized roadmap to scale your profitability." },
    { title: "Implementation", desc: "Deploying tracking, automation, and restructuring ad campaigns." },
    { title: "Optimization", desc: "Continuous A/B testing and algorithmic bidding adjustments." },
    { title: "Continuous Improvement", desc: "Scaling budgets while maintaining target ROAS." }
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle
          title="How We Work"
          subtitle="A systematic, engineered approach to scaling your e-commerce brand."
        />

        <div className="max-w-3xl mx-auto mt-16 relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-secondary shadow-[0_0_10px_rgba(56,189,248,0.8)] -translate-x-1/2 mt-2 md:mt-0 z-10" />

                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="glass p-6 rounded-2xl hover:border-white/20 transition-colors">
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
