'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import Image from 'next/image';

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800&auto=format&fit=crop',
    label: 'Vitrificação',
    span: 'large',
  },
  {
    src: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800&auto=format&fit=crop',
    label: 'Polimento',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop',
    label: 'Detalhamento',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800&auto=format&fit=crop',
    label: 'Higienização',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop',
    label: 'Exterior',
    span: 'large',
  },
];

export default function Gallery() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section
      id="galeria"
      style={{ padding: '8rem 0', backgroundColor: 'var(--color-brand-graphite)' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Header */}
        <div
          ref={elementRef}
          className={`reveal ${isVisible ? 'visible' : ''}`}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem' }}
        >
          <div>
            <span className="section-label">Portfólio</span>
            <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginTop: '0.75rem', lineHeight: 1.1 }}>
              Nossos{' '}
              <span className="gradient-gold">resultados.</span>
            </h2>
          </div>
          <a href="#contato" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-brand-gold)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(201, 168, 76, 0.3)', padding: '0.6rem 1.25rem', borderRadius: '9999px', letterSpacing: '0.05em', transition: 'all 0.2s', backgroundColor: 'rgba(201, 168, 76, 0.06)' }}>
            Ver Mais Trabalhos
          </a>
        </div>

        {/* Masonry Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'auto', gap: '1rem' }}>
          {galleryItems.map((item, i) => (
            <GalleryItem key={i} item={item} delay={i * 80} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #galeria .gallery-grid { grid-template-columns: 1fr 1fr !important; }
          #galeria .gallery-large { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}

function GalleryItem({ item, delay, index }: { item: typeof galleryItems[0]; delay: number; index: number }) {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });
  const isLarge = item.span === 'large';

  return (
    <div
      ref={elementRef}
      className={`reveal ${isVisible ? 'visible' : ''}`}
      style={{
        transitionDelay: `${delay}ms`,
        gridColumn: isLarge ? 'span 2' : 'span 1',
        borderRadius: 'var(--radius-card)',
        overflow: 'hidden',
        position: 'relative',
        aspectRatio: isLarge ? '16/9' : '4/3',
        cursor: 'pointer',
        border: '1px solid var(--color-brand-border)',
      }}
      onMouseEnter={(e) => {
        const overlay = (e.currentTarget as HTMLElement).querySelector('.gallery-overlay') as HTMLElement;
        const img = (e.currentTarget as HTMLElement).querySelector('img') as HTMLElement;
        if (overlay) overlay.style.opacity = '1';
        if (img) img.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        const overlay = (e.currentTarget as HTMLElement).querySelector('.gallery-overlay') as HTMLElement;
        const img = (e.currentTarget as HTMLElement).querySelector('img') as HTMLElement;
        if (overlay) overlay.style.opacity = '0';
        if (img) img.style.transform = 'scale(1)';
      }}
    >
      <Image
        src={item.src}
        alt={item.label}
        fill
        style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
        className="gallery-img"
      />
      {/* Dark base overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,8,8,0.7) 0%, transparent 60%)' }} />
      {/* Hover overlay */}
      <div
        className="gallery-overlay"
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(201, 168, 76, 0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s ease' }}
      >
        <span style={{ color: '#080808', fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Ver Detalhes</span>
      </div>
      {/* Label */}
      <div style={{ position: 'absolute', bottom: '1rem', left: '1rem' }}>
        <span style={{ backgroundColor: 'rgba(8,8,8,0.7)', backdropFilter: 'blur(8px)', color: 'var(--color-brand-white)', fontSize: '0.75rem', fontWeight: 600, padding: '0.3rem 0.75rem', borderRadius: '9999px', letterSpacing: '0.08em', border: '1px solid rgba(255,255,255,0.1)' }}>
          {item.label}
        </span>
      </div>
    </div>
  );
}
