

import { motion } from 'framer-motion';

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white text-white text-lg"
    >
      
    </motion.div>
  );
}
