'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { MessageCircle } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-brand-black/40 to-brand-black z-10" />
        <div className="w-full h-full bg-brand-graphite flex items-center justify-center">
          <span className="text-brand-graphite/50 text-sm">Background Image Placeholder (Carro Brilhando)</span>
        </div>
      </div>

      <div 
        ref={elementRef}
        className={`relative z-20 text-center px-6 max-w-4xl mx-auto reveal ${isVisible ? 'visible' : ''}`}
      >
        <span className="text-brand-gold uppercase tracking-[0.2em] font-bold text-sm mb-4 block">
          Estética Premium Auto Care
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          O brilho que seu <br className="hidden md:block" />
          <span className="text-brand-gold">carro merece.</span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Especialistas em detalhamento automotivo. Elevamos a estética do seu veículo ao estado de arte com técnicas avançadas e produtos premium.
        </p>
        
        <a 
          href="#contato"
          className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-black px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105"
        >
          <MessageCircle size={20} />
          Agendar Avaliação
        </a>
      </div>
    </section>
  );
}
