'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Award, Clock, Star, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const checks = [
  'Produtos importados com certificação internacional',
  'Profissionais treinados pelas maiores marcas do setor',
  'Maquinário profissional de última geração',
  'Garantia em todos os serviços realizados',
  'Atendimento exclusivo com hora marcada',
];

export default function About() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });
  const { elementRef: textRef, isVisible: textVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section
      id="sobre"
      style={{ padding: '8rem 0', backgroundColor: 'var(--color-brand-black)', overflow: 'hidden' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', flexWrap: 'wrap', gap: '5rem', alignItems: 'center' }}>

        {/* Image Column */}
        <div
          ref={elementRef}
          className={`reveal ${isVisible ? 'visible' : ''}`}
          style={{ flex: '1', minWidth: '280px', position: 'relative' }}
        >
          {/* Main image */}
          <div style={{ borderRadius: 'var(--radius-card)', overflow: 'hidden', aspectRatio: '3/4', position: 'relative', border: '1px solid var(--color-brand-border)' }}>
            <Image
              src="https://images.unsplash.com/photo-1617531653332-bd46c16f4d68?q=80&w=1000&auto=format&fit=crop"
              alt="Técnico de estética automotiva aplicando vitrificação"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,8,8,0.6) 0%, transparent 50%)' }} />
          </div>

          {/* Floating stat card */}
          <div style={{
            position: 'absolute', bottom: '2rem', right: '-1.5rem',
            background: 'linear-gradient(135deg, rgba(201, 168, 76, 0.15), rgba(201, 168, 76, 0.05))',
            border: '1px solid rgba(201, 168, 76, 0.3)',
            backdropFilter: 'blur(20px)',
            borderRadius: '1rem',
            padding: '1.5rem',
            textAlign: 'center',
            minWidth: '140px',
          }}>
            <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '2.5rem', color: 'var(--color-brand-gold)', lineHeight: 1 }}>+1k</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(240, 236, 228, 0.7)', marginTop: '0.4rem', letterSpacing: '0.05em' }}>Veículos<br />Transformados</div>
          </div>

          {/* Secondary accent image */}
          <div style={{
            position: 'absolute', top: '2rem', right: '-2rem',
            width: '130px', height: '130px',
            borderRadius: '1rem',
            overflow: 'hidden',
            border: '2px solid rgba(201, 168, 76, 0.3)',
            display: 'none',
          }} className="accent-img">
            <Image
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=300&auto=format&fit=crop"
              alt="Detalhe de carro polido"
              fill
              style={{ objectFit: 'cover' }}
              sizes="130px"
            />
          </div>
        </div>

        {/* Text Column */}
        <div
          ref={textRef}
          className={`reveal ${textVisible ? 'visible' : ''}`}
          style={{ flex: '1', minWidth: '280px', transitionDelay: '200ms' }}
        >
          <span className="section-label">Sobre Nós</span>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.75rem', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Paixão pelos{' '}
            <span className="gradient-gold">detalhes.</span>
          </h2>
          <p style={{ color: 'rgba(240, 236, 228, 0.6)', lineHeight: 1.85, fontSize: '1rem', marginBottom: '1rem' }}>
            Não somos um lava-rápido. Somos um estúdio de detalhamento automotivo focado na perfeição técnica. Cada veículo que chega até nós recebe atenção total, do cofre ao teto.
          </p>
          <p style={{ color: 'rgba(240, 236, 228, 0.6)', lineHeight: 1.85, fontSize: '1rem', marginBottom: '2.5rem' }}>
            Utilizamos compostos e produtos com certificação internacional, combinando maquinário profissional e técnicas avançadas para entregar um resultado que supera o padrão de fábrica.
          </p>

          {/* Checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2.5rem' }}>
            {checks.map((item) => (
              <div key={item} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <CheckCircle size={18} color="#c9a84c" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ color: 'rgba(240, 236, 228, 0.75)', fontSize: '0.9rem', lineHeight: 1.6 }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Mini stats */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', paddingTop: '2rem', borderTop: '1px solid var(--color-brand-border)' }}>
            {[
              { icon: Award, text: 'Certificados' },
              { icon: Star, text: '5 Estrelas' },
              { icon: Clock, text: 'Pontualidade' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon size={16} color="#c9a84c" />
                <span style={{ fontSize: '0.85rem', color: 'rgba(240, 236, 228, 0.6)', fontWeight: 500 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media (min-width: 900px) { .accent-img { display: block !important; } }`}</style>
    </section>
  );
}
