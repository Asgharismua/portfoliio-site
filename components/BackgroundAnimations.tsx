import React from 'react';
import { motion } from 'framer-motion';

const BackgroundAnimations: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* 
        OPTIMIZATION NOTE: 
        We use `will-change-transform` and simplified animation variants 
        to ensure the browser uses the GPU (Hardware Acceleration) 
        instead of the CPU. This significantly reduces lag.
      */}

      {/* Top Left - Purple */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] min-w-[300px] min-h-[300px] bg-purple-900/30 rounded-full blur-[80px]"
        style={{ willChange: 'transform, opacity' }}
      />
      
      <motion.div 
        animate={{ 
          x: [0, 30, 0], 
          y: [0, 40, 0] 
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "linear",
          repeatType: "reverse"
        }}
        className="absolute top-0 left-0 w-full h-full"
      >
          <div className="absolute top-[10%] left-[10%] w-[300px] h-[300px] bg-indigo-900/20 rounded-full blur-[100px]" />
      </motion.div>

      {/* Bottom Right - Indigo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] min-w-[300px] min-h-[300px] bg-indigo-900/30 rounded-full blur-[80px]"
        style={{ willChange: 'transform, opacity' }}
      />

      <motion.div 
        animate={{ 
            x: [0, -40, 0], 
            y: [0, -30, 0] 
        }}
        transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "linear", 
            repeatType: "reverse"
        }}
        className="absolute bottom-0 right-0 w-full h-full"
      >
         <div className="absolute bottom-[20%] right-[10%] w-[250px] h-[250px] bg-purple-800/20 rounded-full blur-[90px]" />
      </motion.div>
    </div>
  );
};

export default BackgroundAnimations;