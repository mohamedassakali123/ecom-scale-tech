import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { Code2, Target, Eye, Layers } from "lucide-react";

export const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Engineering Mindset",
      desc: "We don't guess. Every campaign, workflow, and dashboard is engineered with precision.",
      icon: <Code2 className="w-6 h-6 text-primary" />
    },
    {
      title: "ROI Focused",
      desc: "Our primary metric is your profitability. If it doesn't scale your bottom line, we don't do it.",
      icon: <Target className="w-6 h-6 text-secondary" />
    },
    {
      title: "Data Transparency",
      desc: "Real-time dashboards give you absolute clarity on where your money goes and what it yields.",
      icon: <Eye className="w-6 h-6 text-primary" />
    },
    {
      title: "Scalable Systems",
      desc: "We build infrastructures that won't break when your business grows 10x.",
      icon: <Layers className="w-6 h-6 text-secondary" />
    }
  ];

  return (
    <section className="py-24 bg-surface/30 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle
          title="Why Choose Us"
          subtitle="We are not just marketers. We are data engineers and performance architects."
        />

        <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="flex items-start gap-4 hover:border-white/20 h-full">
                <div className="p-3 bg-white/5 rounded-lg shrink-0">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">{reason.title}</h3>
                  <p className="text-muted leading-relaxed">{reason.desc}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
