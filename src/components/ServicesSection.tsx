import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Monitor,
  Phone,
  Cloud,
  Shield,
  Cable,
  Network,
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Managed IT Services",
    description:
      "Full network monitoring, security updates, help desk, and on-site support—all at predictable flat rates.",
  },
  {
    icon: Phone,
    title: "Business Phone Systems",
    description:
      "Enterprise VoIP and IP-PBX solutions for 2–500 extensions with CRM and Outlook integration.",
  },
  {
    icon: Cloud,
    title: "Zero Capital Cloud",
    description:
      "Private cloud infrastructure that eliminates CAPEX while delivering state-of-the-art, highly secure managed data.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Multi-layered security with real-time threat detection, endpoint protection, and compliance management.",
  },
  {
    icon: Cable,
    title: "Cable & Structured Wiring",
    description:
      "Professional cable installation and structured wiring for reliable, high-performance network infrastructure.",
  },
  {
    icon: Network,
    title: "Voice PBX Systems",
    description:
      "Advanced PBX solutions designed for call centers and multi-location businesses with seamless scalability.",
  },
];

const ServiceCard = ({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        y: -10,
        rotateY: 5,
        rotateX: -5,
        transition: { duration: 0.3 },
      }}
      className="glass-card-hover p-8 group cursor-pointer"
      style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
    >
      <motion.div
        className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors"
        whileHover={{ rotate: 10, scale: 1.1 }}
      >
        <service.icon className="w-7 h-7 text-primary" />
      </motion.div>
      <h3 className="text-xl font-display font-semibold text-foreground mb-3">
        {service.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed text-sm">
        {service.description}
      </p>
      <div className="mt-6 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        Learn more
        <motion.span
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Enterprise IT Solutions
            <br />
            <span className="gradient-text">Tailored to You</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From network management to cloud infrastructure, we deliver
            end-to-end IT services that scale with your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
