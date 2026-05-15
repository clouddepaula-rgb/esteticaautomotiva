'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Camera } from 'lucide-react';

export default function Gallery() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  // Placeholders for gallery items
  const items = [1, 2, 3, 4, 5, 6];

  return (
    <section id="galeria" className="py-24 bg-brand-graphite">
      <div className="max-w-7xl mx-auto px-6">
        <div 
          ref={elementRef}
          className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Nosso <span className="text-brand-gold">Portfólio</span></h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Resultados reais de transformações que entregamos aos nossos clientes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {items.map((item, index) => (
            <GalleryItem key={item} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryItem({ delay }: { delay: number }) {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <div 
      ref={elementRef}
      className={`aspect-square bg-brand-black rounded-xl overflow-hidden group relative reveal ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 flex items-center justify-center text-gray-600 bg-brand-black border border-white/5 group-hover:border-brand-gold/50 transition-colors">
        <Camera size={32} className="opacity-50" />
      </div>
      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-brand-gold/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span className="text-brand-black font-bold uppercase tracking-widest text-sm">Ver Detalhes</span>
      </div>
    </div>
  );
}
