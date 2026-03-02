import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Services: [
    "Managed IT Services",
    "Business Phone Systems",
    "Voice PBX Systems",
    "Cable Installation",
    "Structured Wiring",
    "Cloud Services",
  ],
  Company: ["About Us", "News", "Contact Us", "Careers"],
  Locations: ["Phoenix, AZ", "Los Angeles, CA", "Austin, TX"],
};

const Footer = () => (
  <footer className="relative border-t border-border bg-card/40">
    {/* Floating shapes in footer */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute w-20 h-20 border border-primary/10 rounded-lg"
        style={{ right: "10%", top: "20%" }}
        animate={{ y: [0, -10, 0], rotate: [0, 45, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-12 h-12 border border-primary/5 rounded-full"
        style={{ left: "5%", bottom: "30%" }}
        animate={{ y: [0, 15, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
    </div>

    <div className="container mx-auto px-6 py-16 relative">
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-display font-bold gradient-text mb-4">
            NewCom Solutions
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm">
            Trusted, end-to-end IT, voice, cable, security, and managed
            network services for businesses across the United States.
          </p>
          <div className="space-y-3">
            <a
              href="mailto:info@newcomsolutionsinc.com"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@newcomsolutionsinc.com
            </a>
            <a
              href="tel:877-523-5388"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              877-523-5388
            </a>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              Phoenix • Los Angeles • Austin
            </div>
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-display font-semibold text-foreground mb-4">
              {title}
            </h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} NewCom Solutions Inc. All Rights
          Reserved.
        </p>
        <div className="flex gap-6">
          {["Privacy Policy", "Terms of Service"].map((t) => (
            <a
              key={t}
              href="#"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
