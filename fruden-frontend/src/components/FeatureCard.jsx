import { motion } from "framer-motion";

export default function FeatureCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-primary transition"
    >
      <h4 className="text-xl font-heading text-primary mb-2">{title}</h4>
      <p className="text-gray-400">{desc}</p>
    </motion.div>
  );
}
