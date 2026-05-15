'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { MessageCircle, ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--color-brand-black)',
      }}
    >
      {/* Background Image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Image
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
          alt="Carro premium em estúdio de detalhamento automotivo"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(8,8,8,0.95) 40%, rgba(8,8,8,0.5) 75%, rgba(8,8,8,0.3) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,8,8,1) 0%, transparent 40%)' }} />
      </div>

      {/* Gold decorative line */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '2px', height: '100%', background: 'linear-gradient(to bottom, transparent 0%, #c9a84c 30%, transparent 100%)', zIndex: 1, opacity: 0.6 }} />

      {/* Content */}
      <div
        ref={elementRef}
        className={`reveal ${isVisible ? 'visible' : ''}`}
        style={{ position: 'relative', zIndex: 2, maxWidth: '1280px', margin: '0 auto', padding: '8rem 1.5rem 4rem', width: '100%' }}
      >
        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(201, 168, 76, 0.3)', borderRadius: '9999px', padding: '0.4rem 1rem', marginBottom: '2rem', backgroundColor: 'rgba(201, 168, 76, 0.08)' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#c9a84c', display: 'inline-block' }} />
          <span className="section-label" style={{ fontSize: '0.7rem' }}>Detalhamento Automotivo Premium</span>
        </div>

        {/* Heading */}
        <h1 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(2.8rem, 7vw, 6rem)', lineHeight: 1.05, letterSpacing: '-0.03em', maxWidth: '720px', marginBottom: '1.5rem' }}>
          O brilho que<br />
          seu carro{' '}
          <span className="gradient-gold">merece.</span>
        </h1>

        {/* Description */}
        <p style={{ color: 'rgba(240, 236, 228, 0.6)', fontSize: 'clamp(1rem, 2vw, 1.2rem)', maxWidth: '520px', lineHeight: 1.75, marginBottom: '2.5rem' }}>
          Vitrificação, polimento técnico e higienização de elite. Transformamos a estética do seu veículo com produtos certificados e anos de expertise.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <a
            href="#contato"
            className="btn-gold"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.9rem 2rem', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.95rem' }}
          >
            <MessageCircle size={18} />
            Agendar Avaliação Gratuita
          </a>
          <a
            href="#servicos"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.9rem 2rem', borderRadius: '9999px', border: '1px solid rgba(201, 168, 76, 0.3)', color: 'var(--color-brand-gold)', textDecoration: 'none', fontSize: '0.95rem', transition: 'all 0.2s', backgroundColor: 'rgba(201, 168, 76, 0.06)' }}
          >
            Nossos Serviços
          </a>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'flex', gap: '3rem', marginTop: '5rem', flexWrap: 'wrap' }}>
          {[
            { value: '+1.200', label: 'Veículos Tratados' },
            { value: '5 Anos', label: 'De Experiência' },
            { value: '100%', label: 'Satisfação Garantida' },
          ].map((stat) => (
            <div key={stat.label}>
              <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '2rem', color: 'var(--color-brand-gold)', lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(240, 236, 228, 0.5)', marginTop: '0.3rem', letterSpacing: '0.05em' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#servicos" style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2, color: 'rgba(240, 236, 228, 0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', letterSpacing: '0.15em', textDecoration: 'none', animation: 'bounce 2s infinite' }}>
        SCROLL
        <ChevronDown size={16} />
      </a>
      <style>{`@keyframes bounce { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(6px); } }`}</style>
    </section>
  );
}
