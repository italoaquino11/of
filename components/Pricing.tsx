
import React from 'react';
import { motion } from 'motion/react';

const Pricing: React.FC = () => {
  const newFeatures = [
    "Coaching Korah IA 24/7 via WhatsApp",
    "Treinos 100% personalizados",
    "Planos estruturados de 8, 12 ou 16 semanas",
    "Ajustes em tempo real",
    "integração com Strava",
    "Feedback completo de todos os treinos",
    "Grupo exclusivo da comunidade",
    "Suporte direto pelo WhatsApp",
    "Histórico e plano sempre disponíveis"
  ];

  const plans = [
    {
      name: "Plano Anual",
      subtitle: "Primeiros 14 dias sem cobrança.",
      price: "19,90",
      period: "/mês*",
      totalInfo: {
        total: "Total de R$ 229,90",
        economy: "50% de economia"
      },
      features: newFeatures,
      cta: "Treinar Grátis por 14 Dias",
      highlight: false,
      badge: "MELHOR VALOR"
    },
    {
      name: "Plano Semestral",
      subtitle: "Primeiros 14 dias sem cobrança.",
      price: "22,90",
      period: "/mês*",
      totalInfo: {
        total: "Total de R$ 137,40",
        economy: "43% de economia"
      },
      features: newFeatures,
      cta: "Treinar Grátis por 14 Dias",
      highlight: true,
      badge: "MAIS VENDIDO"
    },
    {
      name: "Plano Mensal",
      subtitle: "Primeiros 14 dias sem cobrança.",
      price: "39,90",
      period: "/mês",
      features: newFeatures,
      cta: "Treinar Grátis por 14 Dias",
      highlight: false
    }
  ];

  return (
    <section id="pricing-section" className="py-24 md:py-32 relative bg-black overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 relative z-10"
      >
        <div className="text-center mb-16 md:mb-20 space-y-4 px-2">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white leading-[1.1]">
            ESCOLHA SEU <span className="text-[#FF5A1F]">PLANO.</span>
          </h2>
          <p className="text-gray-400 font-medium text-base md:text-xl max-w-4xl mx-auto leading-relaxed">
            Treinos exclusivos, benefícios reais e acompanhamento 24/7 por menos que uma assessoria tradicional — evolua com quem vive a corrida como você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto items-stretch">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02, translateY: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`relative p-8 sm:p-10 rounded-[40px] md:rounded-[48px] border transition-all duration-500 group flex flex-col ${
                plan.highlight 
                ? 'bg-[#111] border-[#FF5A1F]/60 shadow-2xl shadow-[#FF5A1F]/10 lg:scale-105 z-10' 
                : 'bg-[#080808] border-[#FF5A1F]/30 hover:border-[#FF5A1F]/50'
              }`}
            >
              {plan.badge && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase italic tracking-widest text-white whitespace-nowrap ${plan.highlight ? 'korah-gradient' : 'bg-zinc-800 border border-white/10'}`}>
                  {plan.badge}
                </div>
              )}

              <div className="mb-8 md:mb-10 text-center lg:text-left">
                <h3 className="text-xl font-black italic uppercase text-white mb-1">{plan.name}</h3>
                <p className="text-[#FF5A1F] text-[10px] md:text-xs font-bold uppercase italic tracking-wider mb-4">{plan.subtitle}</p>
                
                <div className="flex items-baseline justify-center lg:justify-start gap-1">
                  <span className="text-lg font-bold text-gray-500">R$</span>
                  <span className="text-5xl md:text-6xl font-black italic tracking-tighter text-white">{plan.price}</span>
                  <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{plan.period}</span>
                </div>
                
                {plan.totalInfo && (
                  <p className="mt-2 text-gray-500 text-[11px] md:text-xs font-bold tracking-tight">
                    {plan.totalInfo.total} · <span className="text-[#00C853]">{plan.totalInfo.economy}</span>
                  </p>
                )}
              </div>

              <ul className="space-y-4 md:space-y-5 mb-10 md:mb-12 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-sm md:text-[15px] font-medium text-gray-200">
                    <div className="shrink-0 mt-0.5">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#FF5A1F" strokeWidth="2.5"/>
                        <path d="M8 12.5L10.5 15L16 9" stroke="#FF5A1F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full py-4 md:py-5 rounded-2xl md:rounded-3xl font-black text-base md:text-lg uppercase italic transition-all active:scale-95 korah-gradient text-white shadow-xl shadow-[#FF5A1F]/20 border-none">
                {plan.cta}
              </button>
              <p className="mt-3 text-center text-[10px] md:text-[11px] text-gray-600 font-medium">
                Cancele em &lt;30s em korah.fit/cancelar
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 md:mt-16 text-center px-4">
          <p className="text-[9px] md:text-[10px] text-gray-700 font-black uppercase tracking-[0.3em] md:tracking-[0.4em]">Pagamento Seguro via Stripe & Ebanx</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Pricing;
