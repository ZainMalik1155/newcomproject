import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingDown, Zap, ShieldCheck, Scaling } from "lucide-react";

const benefits = [
  {
    icon: TrendingDown,
    title: "Reduce Costs by 42%",
    description:
      "Eliminate costly in-house IT overhead with our flat-rate managed services. One predictable monthly cost.",
    stat: "42%",
    statLabel: "Average Savings",
  },
  {
    icon: Zap,
    title: "Maximize Efficiency",
    description:
      "Streamline operations with the smartest people and latest technology supporting your business 24/7.",
    stat: "24/7",
    statLabel: "Support Available",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Reliability",
    description:
      "99.9% uptime SLA with proactive monitoring, real-time threat detection, and instant incident response.",
    stat: "99.9%",
    statLabel: "Uptime Guaranteed",
  },
  {
    icon: Scaling,
    title: "Scale Without CAPEX",
    description:
      "Grow your infrastructure on demand without capital investments. Scale up or down seamlessly.",
    stat: "0",
    statLabel: "CAPEX Required",
  },
];

const BenefitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="benefits" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="container mx-auto px-6 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Results That Speak
            <br />
            <span className="gradient-text">For Themselves</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card-hover p-8 flex gap-6"
            >
              <div className="shrink-0">
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <b.icon className="w-8 h-8 text-primary" />
                </motion.div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                  {b.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {b.description}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-display font-bold gradient-text">
                    {b.stat}
                  </span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    {b.statLabel}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
