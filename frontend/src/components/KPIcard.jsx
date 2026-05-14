import { motion } from "framer-motion";

export default function KPIcard({
  title,
  value,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-slate-800 p-6 rounded-xl"
    >
      <h3>{title}</h3>
      <p className="text-3xl mt-3">
        {value}
      </p>
    </motion.div>
  );
}