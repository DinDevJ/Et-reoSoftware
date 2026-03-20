import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="hero" className="text-center px-4 pt-24 pb-16 max-w-[950px] mx-auto">
      <div className="hero-content">
        <h1 className="text-5xl md:text-6xl font-extrabold text-[var(--text-main)] leading-[1.1] mb-8 tracking-tight">
          Desarrollo de software <span className="font-['Caveat'] text-[var(--color-accent)] text-6xl md:text-[5rem] font-bold inline-block -rotate-3 ml-2">a tu medida</span>
        </h1>
        
        <p className="text-xl text-[var(--text-muted)] max-w-[750px] mx-auto mb-12 leading-[1.8]">
          Somos un dúo de estudiantes de ingeniería enfocados en crear soluciones tecnológicas reales para negocios. Escalables, rápidas y modernas.
        </p>

        <div className="flex justify-center gap-5 mb-20 flex-col sm:flex-row items-center">
          <a href="#contacto" className="bg-[var(--color-primary)] text-white px-8 py-3.5 rounded-md text-lg font-semibold hover:bg-[var(--color-primary-hover)] transition-colors shadow-lg shadow-blue-500/30">
            Cotizar proyecto
          </a>
          <a href="#servicios" className="bg-[#F3F4F6] text-[var(--text-main)] px-8 py-3.5 rounded-md text-lg font-semibold hover:bg-[#E5E7EB] transition-colors">
            Ver servicios
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center w-full max-w-[600px] mx-auto">
        <img 
          src="/images/mockup-gymsystem.png" 
          alt="Mockup Sistema Gimnasio" 
          className="w-full h-auto rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-transform duration-300"
        />
        
        <div className="mt-6 text-center px-4 bg-white/5 rounded-lg p-5">
          <h3 className="mb-3 text-2xl font-bold text-[var(--text-main)]">Te presentamos GymSystem</h3>
          <p className="text-base leading-[1.6] text-[var(--text-muted)] m-0 pb-4">
            Nuestro software integral de gestión de gimnasios. Simplifica y automatiza el control de membresías, elevando la seguridad y modernizando las instalaciones con acceso biométrico avanzado.
          </p>
          <a href="#contacto" className="inline-block mt-4 bg-[var(--color-primary)] text-white px-6 py-2.5 rounded-md font-semibold hover:bg-[var(--color-primary-hover)] transition-colors">
            Mas sobre GymSystem
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;