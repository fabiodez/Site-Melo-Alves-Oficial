import React from 'react';
import { Reveal } from './Reveal';
import { Check, Award, Medal, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: "BRONZE",
    price: "Início",
    icon: <Award className="w-6 h-6" />,
    features: [
      "12 Posts Mensais",
      "Stories Semanais (2x)",
      "Legendas Criativas",
      "Relatório Básico",
      "Suporte por E-mail"
    ],
    color: "from-orange-700 to-amber-900",
    border: "border-orange-900",
    text: "text-orange-200",
    glow: "shadow-orange-900/20"
  },
  {
    name: "PRATA",
    price: "Avanço",
    popular: true,
    icon: <Medal className="w-6 h-6" />,
    features: [
      "20 Posts Mensais",
      "Stories Diários (1x)",
      "Edição de Reels Simples",
      "Interação com Seguidores",
      "Relatório Mensal Detalhado",
      "Suporte WhatsApp"
    ],
    color: "from-gray-300 to-slate-500",
    border: "border-gray-500",
    text: "text-gray-100",
    glow: "shadow-gray-500/20"
  },
  {
    name: "OURO",
    price: "Escala",
    icon: <Trophy className="w-6 h-6" />,
    features: [
      "30 Posts Mensais",
      "Stories Diários (3x)",
      "Roteiros & Edição de Reels",
      "Gestão de Tráfego Incluso",
      "Consultoria Mensal",
      "Suporte VIP 24/7"
    ],
    color: "from-yellow-300 via-gold-500 to-yellow-600",
    border: "border-gold-500",
    text: "text-gold-100",
    glow: "shadow-gold-500/20"
  }
];

const SocialMediaPlans: React.FC = () => {
  return (
    <section id="plans" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              PLANOS <span className="gold-text">REDES SOCIAIS</span>
            </h2>
            <p className="text-gray-400">Escolha a estratégia ideal para a sua presença digital.</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <Reveal key={index} delay={index * 0.2}>
              <motion.div 
                whileHover={{ y: -10 }}
                className={`relative p-8 rounded-3xl bg-black/60 backdrop-blur-sm border ${plan.border} ${plan.popular ? 'shadow-[0_0_40px_rgba(255,255,255,0.05)] scale-105 z-10' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-lg">
                    Mais Popular
                  </div>
                )}
                
                {/* Header do Card com Ícone */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className={`text-sm font-bold tracking-[0.2em] uppercase mb-2 ${plan.text}`}>{plan.name}</h3>
                        <div className="text-4xl font-display font-bold text-white">{plan.price}</div>
                    </div>
                    <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 ${plan.text} shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-md`}>
                        {plan.icon}
                    </div>
                </div>
                
                {/* Linha Decorativa */}
                <div className={`h-[2px] w-full bg-gradient-to-r ${plan.color} mb-8 opacity-70`}></div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm group">
                      <div className={`mt-0.5 p-0.5 rounded-full border ${plan.border} ${plan.text} opacity-70 group-hover:opacity-100 transition-opacity`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="group-hover:text-white transition-colors duration-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider text-xs transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-white text-black hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                    : 'bg-transparent border border-gray-700 text-white hover:border-gold-500 hover:text-gold-500 hover:bg-gold-500/10'
                }`}>
                  Selecionar Plano
                </button>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMediaPlans;