'use client';
import { useState } from 'react';
import { motion } from "framer-motion";

export function FactAssistModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button 
        className="bg-luxury-gold text-black px-4 py-2 rounded-full font-semibold shadow-lg hover:bg-luxury-rose"
        onClick={() => setOpen(true)}
      >
        Open Fact Assist
      </button>

      {open && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center"
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
        >
          <div className="bg-white text-black p-8 rounded-2xl shadow-2xl w-96">
            <h2 className="text-xl font-bold mb-4">Fact Assist</h2>
            <p className="text-gray-700">This is where AI-powered fact assistance will appear.</p>
            <button 
              onClick={() => setOpen(false)} 
              className="mt-4 bg-luxury-rose text-white px-4 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </motion.div>
      )}
    </>
  )
}