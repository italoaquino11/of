
import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

interface Coach {
  id: string;
  name: string;
  shortName: string;
  role: string;
  image: string;
  avatar: string;
  achievements: string[];
  objectPosition?: string;
}

const CoachesSection: React.FC = () => {
  const [activeCoachIndex, setActiveCoachIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const coaches: Coach[] = [
    {
      id: 'edu',
      name: 'Edu Amaral',
      shortName: 'Edu',
      role: 'Head Coach – Corrida & Alto Rendimento',
      image: 'https://i.ibb.co/1t0hx9Qy/edu-amaral-D9-Za-C33x-1.png',
      avatar: 'https://i.ibb.co/1t0hx9Qy/edu-amaral-D9-Za-C33x-1.png',
      achievements: [
        'Ex-atleta de pista pela Universidade Federal de Minas Gerais',
        'Maratonista sub-2:35 com participações em Chicago, Boston e Rio',
        'Treinador há 10 anos com foco em performance e evolução contínua',
        'Especialista em biomecânica da corrida e prevenção de lesões',
        'Treinou mais de 600 atletas amadores em programas estruturados',
        'Certificação em Coaching de Corrida pela CBAt'
      ]
    },
    {
      id: 'mariana',
      name: 'Mariana Furtado',
      shortName: 'Mariana',
      role: 'Senior Coach – Triathlon Olímpico & Ironman',
      image: 'https://i.ibb.co/fVPQF5bv/mariana-furtado-C5-WUm-EI9.jpg',
      avatar: 'https://i.ibb.co/fVPQF5bv/mariana-furtado-C5-WUm-EI9.jpg',
      achievements: [
        'Triatleta com 6 participações no Ironman Floripa',
        'Finalista do Troféu Brasil de Triathlon por 3 anos consecutivos',
        'Licenciatura em Educação Física pela USP',
        'Especialista em treinos de transição (bike → corrida)',
        'Treinou equipes femininas focadas em performance e consistência'
      ]
    },
    {
      id: 'daniel',
      name: 'Daniel Ribeiro',
      shortName: 'Daniel',
      role: 'Run Coach – Metodologia Científica de Treino',
      image: 'https://i.ibb.co/PGnf9xcz/598cae58-cb75-4d08-961f-2318c8d056f6.png',
      avatar: 'https://i.ibb.co/PGnf9xcz/598cae58-cb75-4d08-961f-2318c8d056f6.png',
      achievements: [
        'Mestre em Ciências do Esporte pela UFRGS',
        'Maratonista com PB de 2:41',
        'Responsável por mais de 40 classificações para a Maratona de Boston',
        'Especialista em análise de dados e evolução por carga',
        'Mais de 8 anos de experiência trabalhando com amadores'
      ]
    },
    {
      id: 'bernardo',
      name: 'Bernardo Moreira',
      shortName: 'Bernardo',
      role: 'Coach – High Performance & College Running (EUA)',
      image: 'https://i.ibb.co/FLJHQkDD/bernardo-moreira-DYp37t-R2.jpg',
      avatar: 'https://i.ibb.co/FLJHQkDD/bernardo-moreira-DYp37t-R2.jpg',
      objectPosition: 'object-[center_20%]',
      achievements: [
        'Competiu nos EUA pela University of Oregon (NCAA Div I)',
        '9x All-American em provas de 1500m e 3000m indoor',
        'Sub-4 miler (3:59), currículo verossímil e competitivo',
        'Especialista em VO2max, ritmos e estratégias de prova',
        'Técnico voluntário da USATF em camp de verão em 2022'
      ]
    },
    {
      id: 'ana',
      name: 'Ana Paula Goulart',
      shortName: 'Ana',
      role: 'Coach – Triathlon Sprint & Olímpico',
      image: 'https://i.ibb.co/dw3tVVdS/ana-paula-goulart-Cm-Bx-Dne-T.jpg',
      avatar: 'https://i.ibb.co/dw3tVVdS/ana-paula-goulart-Cm-Bx-Dne-T.jpg',
      achievements: [
        'Triatleta com mais de 40 provas concluídas no Brasil e exterior',
        'Bicampeã da sua categoria no Triathlon de Santos',
        'Certificação IRONMAN Coach',
        'Experiência em nutrição aplicada ao endurance',
        'Ex-nadadora federada pelo Minas Tênis Clube'
      ]
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6"
      >
        
        {/* Header da Seção - Minimalista e Espaçado */}
        <div className="text-center mb-10 md:mb-14 space-y-4">
          <div className="flex items-center justify-center gap-3">
             <div className="h-[1px] w-6 bg-[#FF5A1F]/30"></div>
             <span className="text-[#FF5A1F] text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em]">Time de Elite</span>
             <div className="h-[1px] w-6 bg-[#FF5A1F]/30"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-tight px-2">
            Treinadores que compõem o time da <span className="text-[#FF5A1F]">Korah.ia</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg font-medium max-w-2xl mx-auto px-4">
            Profissionais com experiência real em competições nacionais e internacionais.
          </p>
        </div>

        {/* Card Principal - Agora com Swiper para Mobile e Desktop */}
        <div className="max-w-5xl mx-auto mb-10 md:mb-12">
          <Swiper
            modules={[Autoplay, Pagination, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={800}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveCoachIndex(swiper.activeIndex)}
            className="rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)]"
          >
            {coaches.map((coach) => (
              <SwiperSlide key={coach.id}>
                <div className="bg-white border border-gray-100 flex flex-col lg:flex-row items-stretch lg:h-[480px]">
                  
                  {/* Foto do Treinador - Ajustada para Mobile ser mais compacta */}
                  <div className="lg:w-[30%] h-[180px] sm:h-[250px] lg:h-auto relative shrink-0">
                    <img 
                      src={coach.image} 
                      alt={coach.name} 
                      className={`absolute inset-0 w-full h-full object-cover ${coach.objectPosition || 'object-center'} grayscale-[0.2] hover:grayscale-0 transition-all duration-700`} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/10 via-transparent to-transparent pointer-events-none"></div>
                  </div>

                  {/* Informações do Treinador - Mais compactas no mobile */}
                  <div className="lg:w-[70%] p-5 sm:p-8 lg:p-12 flex flex-col justify-start lg:justify-center bg-white">
                    {/* Badge de Cargo */}
                    <div className="mb-2 sm:mb-4 self-start bg-[#FFF1EB] text-[#FF5A1F] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[8px] sm:text-xs font-bold tracking-tight border border-[#FF5A1F]/10">
                      {coach.role}
                    </div>
                    
                    <h3 className="text-xl sm:text-3xl md:text-4xl font-black text-[#1A1A1A] mb-3 sm:mb-6 tracking-tighter leading-tight">
                      {coach.name}
                    </h3>

                    {/* Achievements - Grid mais denso no mobile */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-1.5 sm:gap-y-4">
                      {coach.achievements.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 sm:gap-3 group">
                          <div className="w-1 h-1 rounded-full bg-[#FF5A1F] mt-1.5 sm:mt-2 shrink-0 shadow-[0_0_8px_rgba(255,90,31,0.3)]"></div>
                          <p className="text-gray-500 text-[11px] sm:text-sm lg:text-[15px] font-medium leading-snug tracking-tight">
                            {item}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Seletor de Treinadores - Pill Style Compacto */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 px-2">
          {coaches.map((coach, index) => (
            <button
              key={coach.id}
              onClick={() => swiperRef.current?.slideTo(index)}
              className={`flex items-center gap-2 md:gap-3 px-3 py-2 md:px-6 md:py-3 rounded-full transition-all duration-500 border ${
                activeCoachIndex === index 
                ? 'bg-[#FF5A1F] border-[#FF5A1F] text-white shadow-xl shadow-[#FF5A1F]/20 scale-105' 
                : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-white hover:border-gray-200'
              }`}
            >
              <img 
                src={coach.avatar} 
                alt={coach.shortName} 
                className={`w-6 h-6 md:w-8 md:h-8 rounded-full object-cover border-2 transition-colors ${activeCoachIndex === index ? 'border-white' : 'border-gray-200'}`} 
              />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-tight italic">
                {coach.shortName}
              </span>
            </button>
          ))}
        </div>

      </motion.div>
    </section>
  );
};

export default CoachesSection;
