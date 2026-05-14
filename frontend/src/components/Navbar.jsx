import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      className="bg-slate-900 p-4 flex gap-8"
    >
      <Link to="/">Dashboard</Link>
      <Link to="/upload">Upload</Link>
      <Link to="/forecast">Forecast</Link>
      <Link to="/reports">Reports</Link>
    </motion.nav>
  );
}