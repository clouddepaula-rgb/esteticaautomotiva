'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

export default function Contact() {
  const { elementRef, isVisible } = useScrollReveal({ triggerOnce: true });

  return (
    <section id="contato" className="py-24 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div 
            ref={elementRef}
            className={`w-full lg:w-1/2 reveal ${isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Pronto para o <span className="text-brand-gold">próximo nível?</span></h2>
            <p className="text-gray-300 text-lg mb-10">
              Agende uma avaliação gratuita e descubra o que podemos fazer pelo seu veículo.
            </p>

            <div className="space-y-6 mb-10">
              <ContactInfo icon={Phone} text="(11) 99999-9999" />
              <ContactInfo icon={Mail} text="contato@esteticapremium.com.br" />
              <ContactInfo icon={MapPin} text="Av. Principal, 1000 - Bairro Nobre, Cidade - UF" />
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-brand-graphite rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-brand-black transition-colors">
                <Instagram size={20} />
              </a>
              {/* Add other social icons if needed */}
            </div>
          </div>

          <div 
            className={`w-full lg:w-1/2 bg-brand-graphite p-8 md:p-12 rounded-3xl reveal ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="text-2xl font-bold mb-6">Fale Conosco</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Nome Completo</label>
                <input type="text" className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold text-white" placeholder="Seu nome" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">WhatsApp</label>
                <input type="tel" className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold text-white" placeholder="(00) 00000-0000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Serviço de Interesse</label>
                <select className="w-full bg-brand-black border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold text-white appearance-none">
                  <option>Vitrificação de Pintura</option>
                  <option>Higienização Detalhada</option>
                  <option>Polimento Técnico</option>
                  <option>Outros</option>
                </select>
              </div>
              <button 
                type="button"
                className="w-full bg-brand-gold hover:bg-brand-gold-light text-brand-black font-bold py-4 rounded-xl transition-colors mt-4"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon: Icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-brand-graphite rounded-full flex items-center justify-center">
        <Icon className="text-brand-gold" size={18} />
      </div>
      <span className="text-gray-300">{text}</span>
    </div>
  );
}
