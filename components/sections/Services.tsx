'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Shield, Droplet, Sparkles, Leaf, Wrench, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Shield,
    title: 'Vitrificação de Pintura',
    description: 'Proteção nanométrica com dureza 9H. Brilho intenso, repelência a água e proteção contra micro-riscos por até 3 anos.',
    tag: 'Mais Popular',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Droplet,
    title: 'Higienização Detalhada',
    description: 'Limpeza profunda de bancos, carpetes e teto. Extração a vapor e hidratação de couro com produtos premium.',
    tag: null,
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Sparkles,
    title: 'Polimento Técnico',
    description: 'Correção de verniz em múltiplas etapas, removendo marcas de redemoinho e restaurando o brilho original de fábrica.',
    tag: null,
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Leaf,
    title: 'Lavagem Ecológica',
    description: 'Limpeza externa com produtos biodegradáveis de alta lubricidade, eficácia total sem agredir o meio ambiente.',
    tag: null,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop',
  },
  {
    icon: Wrench,
    title: 'Estética de Motores',
    description: 'Limpeza detalhada do compartimento do motor com proteção de plásticos, borrachas e conexões elétricas.',
    tag: null,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop',
  },
];

export default function Services() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section
      id="servicos"
      style={{ padding: '8rem 0', backgroundColor: 'var(--color-brand-graphite)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background decorative circle */}
      <div style={{ position: 'absolute', top: '-200px', right: '-200px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201, 168, 76, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Section Header */}
        <div ref={elementRef} className={`reveal ${isVisible ? 'visible' : ''}`} style={{ marginBottom: '5rem' }}>
          <span className="section-label">O Que Fazemos</span>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginTop: '0.75rem', lineHeight: 1.1 }}>
            Serviços de{' '}
            <span className="gradient-gold">excelência</span>
          </h2>
          <div style={{ width: '48px', height: '3px', background: 'linear-gradient(to right, #c9a84c, transparent)', marginTop: '1.5rem', borderRadius: '2px' }} />
        </div>

        {/* Services Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, delay }: { service: typeof services[0]; delay: number }) {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });
  const Icon = service.icon;

  return (
    <div
      ref={elementRef}
      className={`reveal ${isVisible ? 'visible' : ''}`}
      style={{
        transitionDelay: `${delay}ms`,
        backgroundColor: 'var(--color-brand-card)',
        border: '1px solid var(--color-brand-border)',
        borderRadius: 'var(--radius-card)',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.3s, transform 0.3s',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201, 168, 76, 0.4)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-brand-border)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      }}
    >
      {/* Card Image */}
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
        <img
          src={service.image}
          alt={service.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          loading="lazy"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--color-brand-card) 5%, transparent 70%)' }} />
        {service.tag && (
          <span style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'var(--color-brand-gold)', color: '#080808', fontSize: '0.65rem', fontWeight: 700, padding: '0.3rem 0.7rem', borderRadius: '9999px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            {service.tag}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div style={{ padding: '1.5rem' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--color-brand-gold-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
          <Icon size={20} color="#c9a84c" />
        </div>
        <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.75rem' }}>{service.title}</h3>
        <p style={{ color: 'rgba(240, 236, 228, 0.55)', fontSize: '0.9rem', lineHeight: 1.7 }}>{service.description}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '1.25rem', color: 'var(--color-brand-gold)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em' }}>
          Saiba mais <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
}
