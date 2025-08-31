import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center h-full text-center space-y-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1 className="text-5xl font-bold text-luxury-gold drop-shadow-lg">
        Welcome to Didgar Pro ✨
      </h1>
      <p className="text-xl text-gray-300">
        The World’s First Luxury Social Platform
      </p>
    </motion.div>
  )
}