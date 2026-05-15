'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { MapPin, Phone, Instagram, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });
  const { elementRef: formRef, isVisible: formVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section
      id="contato"
      style={{ padding: '8rem 0', backgroundColor: 'var(--color-brand-black)', borderTop: '1px solid var(--color-brand-border)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background glow */}
      <div style={{ position: 'absolute', bottom: '-200px', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201, 168, 76, 0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: '6rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>

          {/* Left Column */}
          <div
            ref={elementRef}
            className={`reveal ${isVisible ? 'visible' : ''}`}
            style={{ flex: '1', minWidth: '260px' }}
          >
            <span className="section-label">Fale Conosco</span>
            <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.75rem', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              Pronto para o{' '}
              <span className="gradient-gold">próximo nível?</span>
            </h2>
            <p style={{ color: 'rgba(240, 236, 228, 0.6)', lineHeight: 1.85, fontSize: '1rem', marginBottom: '3rem' }}>
              Agende uma avaliação gratuita. Nossa equipe analisará seu veículo e recomendará os melhores serviços para o seu caso.
            </p>

            {/* Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              <ContactRow icon={Phone} label="Telefone" value="(11) 99999-9999" />
              <ContactRow icon={MapPin} label="Endereço" value="Av. Premium, 1000 — São Paulo, SP" />
              <ContactRow icon={Clock} label="Horários" value="Seg–Sex: 8h–18h | Sáb: 8h–14h" />
            </div>

            {/* Social */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <SocialBtn icon={Instagram} label="Instagram" />
              <SocialBtn icon={MessageCircle} label="WhatsApp" />
            </div>
          </div>

          {/* Right Column — Form */}
          <div
            ref={formRef}
            className={`reveal ${formVisible ? 'visible' : ''}`}
            style={{
              flex: '1',
              minWidth: '280px',
              backgroundColor: 'var(--color-brand-card)',
              border: '1px solid var(--color-brand-border)',
              borderRadius: 'var(--radius-card)',
              padding: '2.5rem',
              transitionDelay: '150ms',
            }}
          >
            {/* Gold top border */}
            <div style={{ height: '2px', background: 'linear-gradient(to right, #c9a84c, transparent)', borderRadius: '2px', marginBottom: '2rem' }} />

            <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.4rem', marginBottom: '2rem' }}>Solicitar Avaliação</h3>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <FormField label="Nome Completo" type="text" placeholder="Seu nome" />
              <FormField label="WhatsApp" type="tel" placeholder="(00) 00000-0000" />
              <FormField label="Modelo do Veículo" type="text" placeholder="Ex: BMW 320i 2022" />

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'rgba(240, 236, 228, 0.5)', marginBottom: '0.5rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  Serviço de Interesse
                </label>
                <select style={{ width: '100%', backgroundColor: 'var(--color-brand-graphite)', border: '1px solid var(--color-brand-border)', borderRadius: '0.75rem', padding: '0.85rem 1rem', color: 'var(--color-brand-white)', fontSize: '0.95rem', outline: 'none', cursor: 'pointer' }}>
                  <option>Vitrificação de Pintura</option>
                  <option>Higienização Detalhada</option>
                  <option>Polimento Técnico</option>
                  <option>Lavagem Ecológica</option>
                  <option>Estética de Motor</option>
                  <option>Pacote Completo</option>
                </select>
              </div>

              <button
                type="button"
                className="btn-gold"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%', padding: '1rem', borderRadius: '9999px', border: 'none', cursor: 'pointer', fontSize: '1rem', marginTop: '0.5rem' }}
              >
                <MessageCircle size={18} />
                Enviar Solicitação
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

function FormField({ label, type, placeholder }: { label: string; type: string; placeholder: string }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'rgba(240, 236, 228, 0.5)', marginBottom: '0.5rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        style={{ width: '100%', backgroundColor: 'var(--color-brand-graphite)', border: '1px solid var(--color-brand-border)', borderRadius: '0.75rem', padding: '0.85rem 1rem', color: 'var(--color-brand-white)', fontSize: '0.95rem', outline: 'none' }}
        onFocus={(e) => (e.target.style.borderColor = 'rgba(201, 168, 76, 0.5)')}
        onBlur={(e) => (e.target.style.borderColor = 'var(--color-brand-border)')}
      />
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
      <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--color-brand-gold-dim)', border: '1px solid rgba(201, 168, 76, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={18} color="#c9a84c" />
      </div>
      <div>
        <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(240, 236, 228, 0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.2rem' }}>{label}</div>
        <div style={{ fontSize: '0.9rem', color: 'rgba(240, 236, 228, 0.8)' }}>{value}</div>
      </div>
    </div>
  );
}

function SocialBtn({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <a
      href="#"
      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.2rem', borderRadius: '9999px', border: '1px solid var(--color-brand-border)', backgroundColor: 'var(--color-brand-card)', color: 'rgba(240, 236, 228, 0.6)', fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s', letterSpacing: '0.05em' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201, 168, 76, 0.4)'; (e.currentTarget as HTMLElement).style.color = 'var(--color-brand-gold)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-brand-border)'; (e.currentTarget as HTMLElement).style.color = 'rgba(240, 236, 228, 0.6)'; }}
    >
      <Icon size={16} />
      {label}
    </a>
  );
}
