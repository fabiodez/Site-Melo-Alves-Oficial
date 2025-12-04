import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* 
          REMOVIDO: Camada de Imagem de Fundo e Gradiente específico.
          Agora a seção é transparente para mostrar os efeitos globais (Partículas, Grid, Noise) do App.tsx 
      */}

      {/* Futuristic Background Element - Rotating Rings - Mantidos como elemento decorativo 3D, mas sobre o fundo global */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-30 z-0">
        <div className="absolute inset-0 border border-gold-500/30 rounded-full animate-spin-slow"></div>
        <div className="absolute inset-8 border border-dashed border-white/20 rounded-full animate-reverse-spin"></div>
        <div className="absolute inset-32 border border-dotted border-gold-500/20 rounded-full animate-spin-slow" style={{ animationDuration: '30s' }}></div>
        {/* Efeito de brilho central sutil */}
        <div className="absolute inset-0 bg-gold-500/5 blur-3xl rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Tagline Sofisticada */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold-500"></div>
          <span className="text-gold-200 text-xs tracking-[0.4em] uppercase font-light drop-shadow-lg">Futurismo & Elegância</span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold-500"></div>
        </motion.div>

        {/* Título Principal */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-medium mb-8 leading-tight relative">
          <motion.span 
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ delay: 0.2, duration: 1 }}
            className="block text-white"
          >
            ELEVE SEU
          </motion.span>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="relative inline-block"
          >
            <span className="gold-text block mt-2 font-semibold tracking-wide relative z-10">
              IMPÉRIO DIGITAL
            </span>
            {/* Glow behind text */}
            <div className="absolute inset-0 bg-gold-500/20 blur-xl -z-10 rounded-full"></div>
          </motion.div>
        </h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-300 max-w-2xl mx-auto text-lg font-light tracking-wide mb-12 leading-relaxed font-sans"
        >
          Onde a <span className="text-white font-normal">inteligência artificial</span> encontra o design de luxo. 
          Soluções exclusivas para marcas que exigem excelência.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a href="#plans" className="relative overflow-hidden px-10 py-4 rounded-sm bg-gold-500 text-black font-semibold hover:bg-gold-400 transition-all duration-500 tracking-widest uppercase text-xs group shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <span className="relative z-10 flex items-center gap-2">
              Ver Planos <Sparkles size={14} className="animate-pulse" />
            </span>
            <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </a>
          
          <a href="#services" className="px-10 py-4 rounded-sm border-[0.5px] border-white/20 text-white hover:border-gold-500 hover:text-gold-400 transition-all duration-300 backdrop-blur-sm tracking-widest uppercase text-xs font-light hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Nossos Serviços
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-gray-500 tracking-[0.2em] uppercase animate-pulse">Deslize</span>
          <ChevronDown className="text-gold-500/50 w-5 h-5 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;