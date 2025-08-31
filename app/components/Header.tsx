'use client';
import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header 
      className="w-full p-4 bg-gradient-to-r from-luxury-gold to-luxury-rose text-black font-bold flex justify-between items-center shadow-xl rounded-b-2xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <span className="text-2xl">🌹 Didgar Pro</span>
      <nav className="space-x-6">
        <a href="/" className="hover:text-luxury-dark">Home</a>
        <a href="/create" className="hover:text-luxury-dark">Create</a>
        <a href="/dashboard" className="hover:text-luxury-dark">Dashboard</a>
      </nav>
    </motion.header>
  )
}