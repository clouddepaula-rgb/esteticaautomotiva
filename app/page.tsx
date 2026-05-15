import Navbar from '@/components/common/Navbar';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import Gallery from '@/components/sections/Gallery';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Contact />

      {/* Footer */}
      <footer
        style={{
          backgroundColor: 'var(--color-brand-graphite)',
          borderTop: '1px solid var(--color-brand-border)',
          padding: '3rem 1.5rem',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.05em', color: 'var(--color-brand-white)' }}>ESTÉTICA</span>
            <span style={{ display: 'block', fontFamily: 'var(--font-syne)', fontWeight: 400, fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              PREMIUM AUTO CARE
            </span>
          </div>
          <p style={{ color: 'rgba(240, 236, 228, 0.3)', fontSize: '0.8rem' }}>
            &copy; {new Date().getFullYear()} Estética Premium Auto Care. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
