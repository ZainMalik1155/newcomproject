import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    text: "Every project was completed promptly and without issues. Dependable and trustworthy team.",
    author: "Jesse G.",
    role: "Enterprise Client",
  },
  {
    text: "Professional, detail-oriented, and exceeded expectations. NewCom Solutions delivered top service.",
    author: "Michael D.",
    role: "Business Client",
  },
  {
    text: "Quick, precise, and customer-focused. I would gladly hire NewCom Solutions again.",
    author: "David K.",
    role: "Corporate Client",
  },
  {
    text: "NewCom Solutions repaired our phone system quickly and professionally. Very satisfied with the results.",
    author: "Robert S.",
    role: "Business Client",
  },
  {
    text: "Excellent network setup, clear communication, and smooth delivery. Highly recommend NewCom Solutions.",
    author: "Marc H.",
    role: "Enterprise Client",
  },
  {
    text: "Arrived on time, worked neatly, and delivered exactly what was needed. Great service.",
    author: "Rich R.",
    role: "Business Client",
  },
];

const TestimonialsSection = () => {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const prev = () =>
    setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4">
            Trusted by{" "}
            <span className="gradient-text">Industry Leaders</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-10 md:p-14 text-center relative"
          >
            <Quote className="w-10 h-10 text-primary/30 mx-auto mb-6" />
            <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 font-light">
              "{testimonials[active].text}"
            </p>
            <div>
              <p className="font-display font-semibold text-foreground text-lg">
                {testimonials[active].author}
              </p>
              <p className="text-muted-foreground text-sm">
                {testimonials[active].role}
              </p>
            </div>
          </motion.div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-primary/40 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </motion.button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === active
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
            <motion.button
              onClick={next}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-primary/40 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
