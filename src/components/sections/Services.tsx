import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { BarChart3, PackageCheck, Bot } from "lucide-react";

export const Services = () => {
  const services = [
    {
      title: "Media Buying",
      icon: <BarChart3 className="w-8 h-8 text-primary" />,
      features: [
        "Meta Ads",
        "Creative Testing",
        "Audience Segmentation",
        "Performance Marketing",
        "Conversion Optimization",
      ],
    },
    {
      title: "E-commerce Operations",
      icon: <PackageCheck className="w-8 h-8 text-secondary" />,
      features: [
        "Cash on Delivery",
        "Logistics Optimization",
        "Customer Journey",
        "Operational Performance",
        "Workflow Optimization",
      ],
    },
    {
      title: "Data & Automation",
      icon: <Bot className="w-8 h-8 text-primary" />,
      features: [
        "Dashboards",
        "Power BI",
        "Reporting",
        "API Integration",
        "RPA",
        "Business Intelligence",
      ],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="services" className="py-24 bg-surface/30 border-y border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle
          title="Core Expertise"
          subtitle="Specialized pillars designed to scale operations and maximize your profitability."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 mt-12"
        >
          {services.map((service, i) => (
            <motion.div key={i} variants={item} className="h-full">
              <Card className="flex flex-col h-full group hover:bg-surface/50">
                <div className="p-4 bg-white/5 rounded-xl w-fit mb-6 group-hover:bg-white/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-6 text-white">{service.title}</h3>
                <ul className="space-y-4 mt-auto">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
