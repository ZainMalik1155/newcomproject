import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle } from "lucide-react";

const LeadCaptureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent" />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Left copy */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              Free Evaluation
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
              Get Your Free
              <br />
              <span className="gradient-text">IT Audit Today</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Discover the fastest ways to reduce IT costs and increase
              profitability. No strings attached—just actionable insights from
              our team of experts.
            </p>
            <div className="flex items-center gap-3 text-primary">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="font-display font-bold text-sm">$200</span>
              </div>
              <span className="text-muted-foreground">
                Value — Yours free, no obligation
              </span>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 text-center"
              >
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                <h3 className="text-2xl font-display font-bold text-foreground mb-3">
                  Thank You!
                </h3>
                <p className="text-muted-foreground">
                  We'll reach out within 24 hours with your free evaluation.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card p-8 md:p-10 space-y-6"
              >
                {[
                  { name: "name", label: "Full Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "phone", label: "Phone Number", type: "tel" },
                ].map((field) => (
                  <div key={field.name} className="relative">
                    <label className="text-sm text-muted-foreground mb-2 block">
                      {field.label}
                    </label>
                    <motion.input
                      type={field.type}
                      required
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused(null)}
                      className={`w-full px-4 py-3 rounded-xl bg-secondary/50 border text-foreground placeholder-muted-foreground/50 outline-none transition-all duration-300 ${
                        focused === field.name
                          ? "border-primary shadow-[0_0_20px_-5px_hsl(var(--primary)/0.3)]"
                          : "border-border hover:border-muted-foreground/30"
                      }`}
                      placeholder={field.label}
                    />
                  </div>
                ))}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className={`w-full px-4 py-3 rounded-xl bg-secondary/50 border text-foreground placeholder-muted-foreground/50 outline-none transition-all duration-300 resize-none ${
                      focused === "message"
                        ? "border-primary shadow-[0_0_20px_-5px_hsl(var(--primary)/0.3)]"
                        : "border-border hover:border-muted-foreground/30"
                    }`}
                    placeholder="Tell us about your IT needs..."
                  />
                </div>
                <motion.button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg neon-glow flex items-center justify-center gap-3 hover:brightness-110 transition-all"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 40px -5px hsl(190 100% 50% / 0.5)",
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                  Submit Free Evaluation
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LeadCaptureSection;
