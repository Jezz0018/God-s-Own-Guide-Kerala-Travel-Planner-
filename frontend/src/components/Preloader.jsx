import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car } from 'lucide-react';

const Preloader = ({ onComplete }) => {
  const [stage, setStage] = useState('driving-in'); // driving-in, dropping-text, driving-out

  useEffect(() => {
    // Timeline:
    // 0s: Start driving from left
    // 2s: Reach center and stop
    const timer1 = setTimeout(() => setStage('dropping-text'), 2000);
    // 4.5s: Start driving to right
    const timer2 = setTimeout(() => setStage('driving-out'), 4500);
    // 6.5s: Complete
    const timer3 = setTimeout(() => onComplete(), 6500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Atmosphere Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full relative h-64 flex items-center justify-center">
        
        {/* Neon Car */}
        <motion.div
          initial={{ x: '-60vw' }}
          animate={
            stage === 'driving-in' ? { x: 0 } :
            stage === 'dropping-text' ? { x: 0, scale: [1, 1.05, 1] } :
            { x: '100vw' }
          }
          transition={
            stage === 'driving-in' ? { duration: 2, ease: "easeOut" } :
            stage === 'dropping-text' ? { duration: 2.5, repeat: Infinity } :
            { duration: 1.5, ease: "easeIn" }
          }
          className="absolute z-20"
        >
          <div className="relative group">
            {/* Car Icon with Neon Glow */}
            <Car 
              size={64} 
              className="text-[#00f3ff] drop-shadow-[0_0_15px_rgba(0,243,255,0.8)]" 
              strokeWidth={1}
              fill="rgba(0, 243, 255, 0.05)"
            />
            
            {/* Speed lines when driving */}
            {stage !== 'dropping-text' && (
               <div className="absolute -left-8 top-1/2 -translate-y-1/2 flex gap-1">
                  <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.2 }} className="w-4 h-[1px] bg-[#00f3ff]/50" />
                  <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.2, delay: 0.1 }} className="w-6 h-[1px] bg-[#00f3ff]/50" />
               </div>
            )}
          </div>
        </motion.div>

        {/* Brand Name - Emerging from Car */}
        <AnimatePresence>
          {stage !== 'driving-in' && (
            <motion.div
              initial={{ opacity: 0, y: 0, scale: 0.8 }}
              animate={{ opacity: 1, y: -80, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              className="text-center z-10"
            >
              <motion.span 
                animate={{ color: ['#00f3ff', '#fff', '#00f3ff'] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="font-black tracking-[0.4em] text-[10px] uppercase mb-4 block"
              >
                The Premium Experience
              </motion.span>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter relative">
                God's Own <span className="text-[#00f3ff] drop-shadow-[0_0_20px_rgba(0,243,255,0.5)] italic underline decoration-[#00f3ff]/30">Guide.</span>
                
                {/* Secondary reflection glow */}
                <span className="absolute -bottom-2 left-0 right-0 h-8 bg-blue-600/20 blur-2xl rounded-full -z-10" />
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cyberpunk Ground Line */}
      <div className="absolute bottom-[42%] w-full h-[2px]">
         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00f3ff]/40 to-transparent shadow-[0_0_20px_rgba(0,243,255,0.4)]" />
         <motion.div 
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-1/2" 
         />
      </div>
      
      {/* Loading progress indicator */}
      <div className="absolute bottom-16 flex flex-col items-center gap-4">
        <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
           <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 6, ease: "easeInOut" }}
              className="absolute inset-y-0 left-0 bg-[#00f3ff] shadow-[0_0_10px_#00f3ff]"
           />
        </div>
        <p className="text-[#00f3ff]/40 text-[9px] font-black uppercase tracking-[0.5em] animate-pulse">Syncing Neural Networks</p>
      </div>
    </motion.div>
  );
};

export default Preloader;
