import { motion } from "framer-motion";

const shapes = [
  { size: 60, x: "10%", y: "20%", delay: 0, duration: 6, rotate: 360 },
  { size: 40, x: "80%", y: "15%", delay: 1, duration: 8, rotate: -360 },
  { size: 80, x: "70%", y: "60%", delay: 0.5, duration: 7, rotate: 180 },
  { size: 30, x: "20%", y: "70%", delay: 2, duration: 5, rotate: -180 },
  { size: 50, x: "85%", y: "80%", delay: 1.5, duration: 9, rotate: 360 },
  { size: 35, x: "50%", y: "10%", delay: 0.8, duration: 6, rotate: -360 },
];

const FloatingShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {shapes.map((s, i) => (
      <motion.div
        key={i}
        className="absolute border border-primary/20 rounded-lg"
        style={{
          width: s.size,
          height: s.size,
          left: s.x,
          top: s.y,
          background: `linear-gradient(135deg, hsla(190,100%,50%,0.05), hsla(220,90%,60%,0.05))`,
        }}
        animate={{
          y: [0, -20, 10, 0],
          rotate: [0, s.rotate],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: s.duration,
          repeat: Infinity,
          delay: s.delay,
          ease: "easeInOut",
        }}
      />
    ))}
    {/* Larger wireframe cube */}
    <motion.div
      className="absolute border-2 border-primary/10 rounded-xl"
      style={{ width: 120, height: 120, left: "40%", top: "30%" }}
      animate={{
        rotateX: [0, 360],
        rotateY: [0, 360],
        y: [0, -30, 15, 0],
      }}
      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

export default FloatingShapes;
