import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card max-w-4xl mx-auto rounded-3xl p-8 md:p-12 border-primary/20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Let's Build a <span className="text-gradient">Smarter Growth</span> Infrastructure
          </h2>
          <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto">
            Stop guessing with your marketing budget. Start engineering your success with data-driven decisions.
          </p>
          <Button size="lg" className="px-8 py-4 md:px-10 md:py-5 text-lg">
            Request Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
