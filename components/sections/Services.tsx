'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Shield, Droplet, Sparkles, Leaf, Wrench } from 'lucide-react';

const services = [
  {
    icon: Shield,
    title: 'Vitrificação de Pintura',
    description: 'Proteção nanométrica com dureza 9H. Brilho intenso, repelência a água e proteção contra micro-riscos por até 3 anos.',
  },
  {
    icon: Droplet,
    title: 'Higienização Detalhada',
    description: 'Limpeza profunda de bancos, carpetes e teto, utilizando extração a vapor e hidratação de couro premium.',
  },
  {
    icon: Sparkles,
    title: 'Polimento Técnico',
    description: 'Correção de verniz em múltiplas etapas, removendo marcas de redemoinho e restaurando o brilho original de fábrica.',
  },
  {
    icon: Leaf,
    title: 'Lavagem Ecológica',
    description: 'Limpeza externa segura com produtos biodegradáveis de alta lubricidade, sem agredir o meio ambiente.',
  },
  {
    icon: Wrench,
    title: 'Estética de Motores',
    description: 'Limpeza detalhada do cofre do motor com proteção de plásticos e borrachas, evitando ressecamento.',
  },
];

export default function Services() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section id="servicos" className="py-24 bg-brand-graphite">
      <div className="max-w-7xl mx-auto px-6">
        <div 
          ref={elementRef}
          className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Nossos Serviços</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Oferecemos um portfólio completo de cuidados para elevar o padrão estético do seu veículo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            // Reusing hook logic for staggered animation could be done here, 
            // but for simplicity we'll animate them as a group or add a delay
            return (
              <ServiceCard 
                key={index} 
                service={service} 
                delay={index * 100} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, delay }: { service: any, delay: number }) {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });
  const Icon = service.icon;

  return (
    <div 
      ref={elementRef}
      className={`bg-brand-black p-8 rounded-2xl border border-white/5 hover:border-brand-gold/30 transition-all duration-300 hover:-translate-y-2 group reveal ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-14 h-14 bg-brand-graphite rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-gold/10 transition-colors">
        <Icon className="text-brand-gold" size={28} />
      </div>
      <h3 className="text-xl font-bold mb-3">{service.title}</h3>
      <p className="text-gray-400 leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}
