
import React from 'react';
import { motion } from 'motion/react';

const Partners: React.FC = () => {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false }}
      transition={{ duration: 1 }}
      className="bg-white w-full"
    >
      {/* Linha Superior - Delimitadora de Seção */}
      <div className="w-full h-[1.5px] bg-black"></div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center">
        {/* Texto Auxiliar Centralizado */}
        <p className="text-center text-[#888888] text-[10px] md:text-xs font-medium uppercase tracking-[0.2em] mb-12 md:mb-16">
          Nossos Parceiros
        </p>
        
        {/* Container de Logos com Wrap para Responsividade */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 md:gap-x-24 gap-y-12 md:gap-y-16">
          
          {/* Strava */}
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/PZkTzQSq/strava-logo-png-4.webp" 
              alt="Strava" 
              className="h-12 md:h-20 w-auto object-contain transition-all"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* GARMIN. */}
          <div className="flex items-center">
            <span className="text-2xl md:text-4xl font-black tracking-tight text-black uppercase flex items-baseline">
              GARMIN<span className="text-[#FF5A1F]">.</span>
            </span>
          </div>

          {/* Jumper */}
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/TBQYYP3H/AT-logo-jumper-04.png" 
              alt="Jumper" 
              className="h-11 md:h-17 w-auto object-contain transition-all"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Dobro */}
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/svr7T5X8/12b5e92e95b442e8a12fe1f8a28b7206.png" 
              alt="Dobro" 
              className="h-10 md:h-15 w-auto object-contain transition-all"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>
      </div>

      {/* Linha Inferior - Delimitadora de Seção */}
      <div className="w-full h-[1.5px] bg-black"></div>
    </motion.section>
  );
};

export default Partners;
