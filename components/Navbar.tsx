import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Serviços', href: '#services' },
    { name: 'Planos', href: '#plans' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        scrolled ? 'bg-[#1a1a1c]/80 backdrop-blur-xl border-gold-500/10 py-3' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <motion.img 
              src="https://raw.githubusercontent.com/fabiodez/imagens-ia/a304b4c017cd099810c500cdf4dd6c010045e9c5/logooficial2.png" 
              alt="Melo Alves Digital"
              className="object-contain transition-all duration-300"
              style={{
                height: scrolled ? '40px' : '50px',
                width: 'auto'
              }}
              animate={{ 
                filter: [
                  "drop-shadow(0 0 2px rgba(212,175,55,0.3))", 
                  "drop-shadow(0 0 10px rgba(212,175,55,0.7))", 
                  "drop-shadow(0 0 2px rgba(212,175,55,0.3))"
                ] 
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-gray-300 hover:text-white transition-colors text-xs uppercase tracking-[0.2em] font-light group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="#contact"
              className="bg-transparent border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black text-xs font-bold py-2 px-6 rounded-sm uppercase tracking-widest transition-all duration-300"
            >
              Começar Agora
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gold-500 hover:text-white transition-colors focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1a1a1c] fixed top-0 left-0 w-full z-40 flex flex-col items-center justify-center space-y-8"
          >
            <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-4 text-gray-400 hover:text-white"
            >
                <X size={30} />
            </button>
            
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-display text-white hover:text-gold-500 transition-colors tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-8 px-10 py-4 border border-gold-500 text-gold-500 uppercase tracking-[0.2em] text-sm hover:bg-gold-500 hover:text-black transition-all"
            >
              Começar Agora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;