import React from 'react';
import { Reveal } from './Reveal';
import { Send, Instagram, Linkedin, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
        {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.02] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            {/* Adicionado width="100%" para garantir largura total */}
            <Reveal width="100%">
              {/* 
                  Ajuste de Padding: 
                  Removido o margin negativo que colapsava o container.
                  Mantido o padding (py-6) para garantir espaço para o brilho (glow) e sombras do texto sem cortes.
              */}
              <div className="py-6">
                <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                  PRONTO PARA <span className="gold-text inline-block pt-2 pb-4">O FUTURO?</span>
                </h2>
              </div>
              <p className="text-gray-400 text-lg mb-8">
                Sua marca merece estar à frente. Entre em contato para um orçamento personalizado ou para tirar dúvidas sobre nossos serviços.
              </p>
            </Reveal>

            {/* Visual Image Block for Contact Info */}
            <Reveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden min-h-[300px] mb-8 group">
                 {/* Otimizado: w=800, q=75 */}
                 <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=75&w=800&auto=format&fit=crop" 
                    alt="Conectividade Digital"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity duration-500"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                 
                 <div className="relative z-10 p-8 h-full flex flex-col justify-end space-y-4">
                    <a 
                        href="https://instagram.com/meloalvesdigital" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-4 text-white hover:text-gold-400 transition-colors group/item"
                    >
                        <div className="p-3 bg-gold-500/20 backdrop-blur-md rounded-full text-gold-500 group-hover/item:scale-110 transition-transform">
                            <Instagram />
                        </div>
                        <div>
                            <p className="text-xs text-gray-300 uppercase tracking-wider">Instagram</p>
                            <p className="font-semibold">@meloalvesdigital</p>
                        </div>
                    </a>
                    
                    <a 
                        href="https://wa.me/5511977326477" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 text-white hover:text-gold-400 transition-colors group/item"
                    >
                        <div className="p-3 bg-gold-500/20 backdrop-blur-md rounded-full text-gold-500 group-hover/item:scale-110 transition-transform">
                            <MessageCircle />
                        </div>
                        <div>
                            <p className="text-xs text-gray-300 uppercase tracking-wider">WhatsApp</p>
                            <p className="font-semibold">(11) 97732-6477</p>
                        </div>
                    </a>
                 </div>
              </div>
            </Reveal>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-gold-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
            
            <h3 className="text-2xl font-bold mb-6 text-white relative z-10">Envie uma mensagem</h3>
            <form className="space-y-4 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Nome</label>
                  <input type="text" className="w-full bg-black/50 border border-gray-800 rounded-lg p-3 text-white focus:border-gold-500 focus:outline-none transition-colors" placeholder="Seu nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-500">Empresa</label>
                  <input type="text" className="w-full bg-black/50 border border-gray-800 rounded-lg p-3 text-white focus:border-gold-500 focus:outline-none transition-colors" placeholder="Sua empresa" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">E-mail</label>
                <input type="email" className="w-full bg-black/50 border border-gray-800 rounded-lg p-3 text-white focus:border-gold-500 focus:outline-none transition-colors" placeholder="seu@email.com" />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Serviço de Interesse</label>
                <select className="w-full bg-black/50 border border-gray-800 rounded-lg p-3 text-white focus:border-gold-500 focus:outline-none transition-colors">
                  <option>Criação de Sites</option>
                  <option>Gestão de Redes Sociais</option>
                  <option>Tráfego Pago</option>
                  <option>Convites Digitais</option>
                  <option>Outro</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500">Mensagem</label>
                <textarea rows={4} className="w-full bg-black/50 border border-gray-800 rounded-lg p-3 text-white focus:border-gold-500 focus:outline-none transition-colors" placeholder="Como podemos ajudar?"></textarea>
              </div>

              <button type="button" className="w-full bg-gold-500 text-black font-bold py-4 rounded-full hover:bg-gold-400 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2">
                Enviar Mensagem <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;