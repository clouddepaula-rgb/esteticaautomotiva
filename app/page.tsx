import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import Gallery from '@/components/sections/Gallery';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Contact />
      
      {/* Footer Simples */}
      <footer className="bg-brand-black border-t border-white/5 py-8 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Estética Premium Auto Care. Todos os direitos reservados.
        </p>
      </footer>
    </main>
  );
}
