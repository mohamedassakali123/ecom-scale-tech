import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";

export const TechStack = () => {
  const technologies = [
    "Meta Ads", "Google Analytics", "Google Tag Manager",
    "Power BI", "Looker Studio", "Python",
    "SQL", "Docker", "REST API",
    "Zapier", "Make", "HubSpot", "Stripe", "Webhooks"
  ];

  return (
    <section id="technology" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle
          title="Technology Stack"
          subtitle="Modern infrastructure built for speed, scalability and deep data integration."
        />

        <div className="flex flex-wrap justify-center gap-4 mt-12 max-w-4xl mx-auto">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ y: -3, scale: 1.05 }}
              className="px-6 py-3 rounded-xl bg-surface/50 border border-white/5 hover:border-primary/50 hover:bg-surface transition-all cursor-default"
            >
              <span className="font-medium text-muted hover:text-white transition-colors">{tech}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
