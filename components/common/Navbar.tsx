'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Resultados', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          backgroundColor: scrolled ? 'rgba(8, 8, 8, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201, 168, 76, 0.15)' : '1px solid transparent',
        }}
      >
        <nav style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
          {/* Logo */}
          <a href="/" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1, textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.05em', color: 'var(--color-brand-white)' }}>
              ESTÉTICA
            </span>
            <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 400, fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              PREMIUM AUTO CARE
            </span>
          </a>

          {/* Desktop Links */}
          <ul style={{ display: 'none', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }} className="md-flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setActive(link.href)}
                  style={{
                    fontFamily: 'var(--font-dm-sans)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: active === link.href ? 'var(--color-brand-gold)' : 'rgba(240, 236, 228, 0.7)',
                    textDecoration: 'none',
                    letterSpacing: '0.05em',
                    transition: 'color 0.2s',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            href="#contato"
            className="md-flex btn-gold"
            style={{ display: 'none', padding: '0.6rem 1.5rem', borderRadius: '9999px', fontSize: '0.85rem', textDecoration: 'none' }}
          >
            Agendar Avaliação
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-brand-white)', display: 'flex' }}
            className="mobile-only"
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          style={{
            maxHeight: open ? '400px' : '0',
            overflow: 'hidden',
            transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            backgroundColor: 'rgba(8, 8, 8, 0.98)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  color: 'rgba(240, 236, 228, 0.8)',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontFamily: 'var(--font-syne)',
                  fontWeight: 600,
                  borderBottom: '1px solid rgba(201, 168, 76, 0.1)',
                  paddingBottom: '1.25rem',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="btn-gold"
              style={{ textAlign: 'center', padding: '1rem', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.95rem' }}
            >
              Agendar Avaliação
            </a>
          </div>
        </div>
      </header>

      <style>{`
        @media (min-width: 768px) {
          .md-flex { display: flex !important; }
          .mobile-only { display: none !important; }
        }
      `}</style>
    </>
  );
}
