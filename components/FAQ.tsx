
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const faqs = [
    {
      q: "Como funciona o coaching via WhatsApp?",
      a: "Você receberá seus treinos, dicas e feedback diretamente no WhatsApp. Nossa IA responde em tempo real, analisa seus dados e ajusta seu plano automaticamente. É como ter um coach pessoal 24/7 no seu bolso."
    },
    {
      q: "Como o plano se adapta à minha evolução?",
      a: "A IA monitora constantemente seu progresso através dos feedbacks que você compartilha. Com base na sua performance, cansaço, tempo disponível e objetivos, os treinos são automaticamente ajustados."
    },
    {
      q: "Eu sou iniciante, a Korah serve para mim?",
      a: "Com certeza. Nossa IA adapta o volume e a intensidade para o seu nível atual, garantindo que você evolua sem lesões, seja para correr seu primeiro quilômetro ou uma maratona."
    },
    {
      q: "Como são definidas as metas e objetivos?",
      a: "Durante o onboarding, você define seus objetivos (tempo, distância, competições). A Korah cria um plano progressivo e realista, com metas intermediárias para manter sua motivação em alta."
    },
    {
      q: "Quem está por trás dos treinos?",
      a: "A inteligência da Korah foi construída sobre a metodologia do treinador Leonardo Galdino com mais de 10 anos de experiência em corrida e ultra maratonas formação em Educação Física. Além disso, somos uma empresa certificada pelo CREF: nº 031740-PJ/SP."
    },
    {
      q: "Onde vejo meus treinos? Consigo ajustar o treino ?",
      a: "Tudo direto no site da Korah, e no seu whatsapp o Coach vai mandar seus treinos um dia antes. O ajuste do treino pode ser feito direto no site e tambem no whatsapp, basta falar que tipo de ajuste deseja e o coach faz em tempo real. Mudar o treino, diminuir tempo, diminuir km, tudo feito em tempo real na palma na mao."
    },
    {
      q: "Posso cancelar a qualquer momento?",
      a: "Sim. No plano mensal não há fidelidade. Nos planos semestral e anual, você tem a garantia de 14 dias e após isso a renovação é automática a cada ciclo."
    },
    {
      q: "Qual o número para suporte?",
      a: "É só mandar um WhatsApp pra gente no +55 19 98218-6025. Respondemos rapidinho!"
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#050505]">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto px-6"
      >
        <div className="text-center mb-8 md:mb-12 px-2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white leading-tight">
            DÚVIDAS <span className="text-[#FF5A1F]">FREQUENTES</span>
          </h2>
          <p className="text-gray-400 mt-4 font-medium uppercase tracking-widest text-xs md:text-sm">FAQ</p>
        </div>

        <div className="flex justify-center mb-12">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#FF5A1F]/50 hover:bg-white/10 transition-all active:scale-95"
          >
            <span className="text-sm md:text-base font-black italic uppercase tracking-tight text-white">
              {isExpanded ? 'Recolher FAQ' : 'Ver Perguntas Frequentes'}
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="text-[#FF5A1F]" size={20} />
            </motion.div>
          </button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-4 pb-12">
                {faqs.map((faq, i) => (
                  <div key={i} className="rounded-2xl md:rounded-3xl border border-white/5 bg-black overflow-hidden transition-all">
                    <button 
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                      className="w-full p-6 md:p-8 flex items-center justify-between text-left hover:bg-white/[0.02] gap-4"
                    >
                      <span className="text-base md:text-lg font-black italic uppercase tracking-tight text-white leading-tight">{faq.q}</span>
                      <span className={`text-[#FF5A1F] transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-45' : ''}`}>
                        <svg width="20" height="20" className="md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                      </span>
                    </button>
                    <AnimatePresence>
                      {openIndex === i && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 md:px-8 md:pb-8 text-gray-400 font-medium leading-relaxed text-sm md:text-base">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default FAQ;
