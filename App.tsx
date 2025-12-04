import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import SocialMediaPlans from './components/SocialMediaPlans';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Mouse Follower Logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#1a1a1c] flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center"
        >
          <div className="w-20 h-20 border-[1px] border-gold-500/30 rounded-full flex items-center justify-center relative">
            <div className="absolute inset-0 border-t border-gold-500 rounded-full animate-spin"></div>
            <div className="w-16 h-16 bg-gold-500/10 rounded-full blur-md animate-pulse"></div>
          </div>
          <h2 className="text-gold-200 font-display tracking-[0.3em] text-xl mt-6">MELO ALVES</h2>
          <p className="text-gray-500 text-[10px] mt-2 tracking-[0.5em] font-light">CARREGANDO EXPERIÊNCIA</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1a1c] overflow-x-hidden selection:bg-gold-500/30 selection:text-gold-100 relative">
      
      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 1. Noise Texture */}
      <div className="bg-noise"></div>

      {/* 2. Mouse Follower Spotlight */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.07), transparent 40%)`
        }}
      />

      {/* 3. Floating Particles (Generated via mapping for variety) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animation: `float-particle ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: `-${Math.random() * 10}s`
            }}
          />
        ))}
        
        {/* Animated Orbs */}
        <motion.div 
          animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[120px]"
        />
        
        <motion.div 
           animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.2, 1] }}
           transition={{ duration: 10, repeat: Infinity, delay: 1 }}
           className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-zinc-600/10 rounded-full blur-[120px]"
        />

        {/* Moving Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03] animate-[pulse_8s_infinite]" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)', 
            backgroundSize: '80px 80px',
            transform: 'perspective(500px) rotateX(20deg) scale(1.5)'
          }}
        ></div>
      </div>

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <Services />
        <SocialMediaPlans />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;