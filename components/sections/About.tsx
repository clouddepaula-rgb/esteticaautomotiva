'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Award, Clock, Star } from 'lucide-react';

export default function About() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section id="sobre" className="py-24 bg-brand-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div 
            ref={elementRef}
            className={`w-full lg:w-1/2 relative reveal ${isVisible ? 'visible' : ''}`}
          >
            {/* Image Placeholder */}
            <div className="aspect-[4/5] rounded-3xl bg-brand-graphite overflow-hidden relative border border-white/5">
               <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                 [Foto do Estúdio / Detalhamento em Ação]
               </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-8 bg-brand-gold text-brand-black p-8 rounded-2xl hidden md:block">
              <span className="block text-5xl font-bold font-syne mb-1">+1k</span>
              <span className="font-bold">Veículos<br/>Transformados</span>
            </div>
          </div>

          <div 
            className={`w-full lg:w-1/2 reveal ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '200ms' }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Paixão pelos <span className="text-brand-gold">detalhes</span>.</h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Não somos apenas um lava-rápido. Somos um estúdio de detalhamento automotivo focado na perfeição. Cada veículo que entra em nosso espaço é tratado como uma obra de arte única.
            </p>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed">
              Utilizamos apenas produtos de certificação internacional e maquinário de ponta para garantir resultados que superam as expectativas dos clientes mais exigentes.
            </p>

            <div className="space-y-6">
              <FeatureItem icon={Award} title="Certificação Internacional" text="Profissionais treinados pelas maiores marcas do mundo." />
              <FeatureItem icon={Star} title="Produtos Premium" text="Uso exclusivo de compostos vitrificadores importados." />
              <FeatureItem icon={Clock} title="Atendimento Exclusivo" text="Trabalhamos com agendamento para foco total no seu carro." />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function FeatureItem({ icon: Icon, title, text }: { icon: any, title: string, text: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1 w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
        <Icon className="text-brand-gold" size={20} />
      </div>
      <div>
        <h4 className="font-bold text-lg">{title}</h4>
        <p className="text-gray-400">{text}</p>
      </div>
    </div>
  );
}
