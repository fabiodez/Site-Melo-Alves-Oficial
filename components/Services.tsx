import React from 'react';
import { Reveal } from './Reveal';
import { Globe, Instagram, Mail, TrendingUp, Sparkles, Cpu } from 'lucide-react';

const services = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Criação de Sites",
    description: "Desenvolvimento web focado em performance e conversão. Sites institucionais, landing pages e e-commerces que alavancam negócios.",
    // Otimizado: w=800, q=75
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=75&w=800&auto=format&fit=crop"
  },
  {
    icon: <Instagram className="w-6 h-6" />,
    title: "Gestão de Redes Sociais",
    description: "Estratégia completa de conteúdo para Instagram, Facebook e LinkedIn. Transforme seguidores em clientes fiéis.",
    image: "https://raw.githubusercontent.com/fabiodez/imagens-ia/56a13c4d0dea7b05e8b9460a09d9e73d892ad4c8/INSTAGRAM.png"
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Convites Digitais",
    description: "Convites interativos premium para casamentos e festas. Uma experiência única desde o primeiro contato do convidado.",
    // Imagem atualizada: Convite de casamento elegante em fundo escuro com detalhes dourados (Envelope de lacre)
    image: "https://images.unsplash.com/photo-1607153090263-c7823439b039?q=75&w=800&auto=format&fit=crop"
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Tráfego Pago",
    description: "Gestão de anúncios (Ads) com inteligência de dados para maximizar seu ROI e alcançar o público certo.",
    // Otimizado: w=800, q=75
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=75&w=800&auto=format&fit=crop"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 relative z-10">
          <Reveal width="100%">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                <Cpu size={14} className="text-gold-500" />
                <span className="text-[10px] uppercase tracking-widest text-gray-300">Tecnologia Avançada</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              NOSSOS <span className="gold-text">SERVIÇOS</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Soluções digitais integradas com tecnologia de ponta.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div className="glass-card rounded-2xl group relative overflow-hidden h-full flex flex-col">
                
                {/* Image Area */}
                <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-gold-900/20 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                    <img 
                        src={service.image} 
                        alt={service.title} 
                        loading="lazy"
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1c] to-transparent opacity-90"></div>
                    
                    {/* Icon Floating */}
                    <div className="absolute bottom-4 left-8 w-12 h-12 rounded-full bg-gold-500 text-black flex items-center justify-center shadow-lg z-20 group-hover:scale-110 transition-transform duration-300">
                         {service.icon}
                    </div>
                </div>

                <div className="p-8 pt-4 flex-grow relative z-10">
                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-gold-200 transition-colors flex items-center gap-2 font-display">
                    {service.title}
                    <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 text-gold-500 transition-opacity" />
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed font-light text-sm">
                    {service.description}
                    </p>
                    
                    <div className="mt-6 w-8 h-[1px] bg-gold-500/50 group-hover:w-full transition-all duration-500"></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;