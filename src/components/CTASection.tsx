import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTASection = () => (
  <section className="py-24 relative overflow-hidden">
    {/* Glow bg */}
    <div className="absolute inset-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
    </div>

    <div className="container mx-auto px-6 relative text-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-display font-bold mb-6"
      >
        Ready to{" "}
        <span className="gradient-text">Transform</span>
        <br />
        Your IT Infrastructure?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-muted-foreground text-lg max-w-xl mx-auto mb-10"
      >
        Schedule a free consultation today. No strings attached—we love talking
        outsourced IT.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <motion.a
          href="https://calendly.com/donna-newcomsolutionsinc"
          target="_blank"
          rel="noopener noreferrer"
          className="group px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg neon-glow flex items-center gap-3"
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px -5px hsl(190 100% 50% / 0.5)" }}
          whileTap={{ scale: 0.95 }}
        >
          Schedule a Consultation
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.a>
        <motion.a
          href="tel:877-523-5388"
          className="px-8 py-4 rounded-xl glass-card border-primary/30 text-foreground font-semibold text-lg hover:border-primary/60 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Call 877-523-5388
        </motion.a>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
