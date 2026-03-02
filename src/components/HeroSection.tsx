import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import ParticleField from "./ParticleField";
import FloatingShapes from "./FloatingShapes";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background image */}
    <div
      className="absolute inset-0 bg-cover bg-center opacity-40"
      style={{ backgroundImage: `url(${heroBg})` }}
    />
    {/* Gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />

    <ParticleField />
    <FloatingShapes />

    <div className="relative z-10 container mx-auto px-6 text-center">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20 mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-sm text-muted-foreground">
          Serving Phoenix • Los Angeles • Austin
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6"
      >
        <span className="text-foreground">Next-Gen IT </span>
        <br />
        <span className="gradient-text neon-text">Solutions</span>
        <span className="text-foreground"> That</span>
        <br />
        <span className="text-foreground">Drive Growth</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
      >
        Trusted managed IT, VoIP, and network services that cut costs by 42%
        while future-proofing your infrastructure. Over 20 years of innovation.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <motion.a
          href="#contact"
          className="group px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg neon-glow flex items-center gap-3 hover:brightness-110 transition-all"
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px -5px hsl(190 100% 50% / 0.5)" }}
          whileTap={{ scale: 0.95 }}
        >
          Get Free Evaluation
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.a>
        <motion.a
          href="https://calendly.com/donna-newcomsolutionsinc"
          target="_blank"
          rel="noopener noreferrer"
          className="group px-8 py-4 rounded-xl glass-card border-primary/30 text-foreground font-semibold text-lg flex items-center gap-3 hover:border-primary/60 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Play className="w-5 h-5 text-primary" />
          Schedule Demo
        </motion.a>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
      >
        {[
          { value: "20+", label: "Years Experience" },
          { value: "42%", label: "Cost Reduction" },
          { value: "1000+", label: "Clients Served" },
          { value: "99.9%", label: "Uptime SLA" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 + i * 0.1 }}
          >
            <div className="text-3xl md:text-4xl font-display font-bold gradient-text">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>

    {/* Bottom gradient fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default HeroSection;
