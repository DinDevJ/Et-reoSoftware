const About = () => {
  const techData = [
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
    { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
    { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
    { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
    { name: 'Dart', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },
    { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' }
  ];

  return (
    <section id="nosotros" className="bg-bgMain py-24 px-6 md:px-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-caveat text-primary text-5xl md:text-6xl -rotate-2 mb-6">El factor humano detrás del código</h2>
        <p className="text-xl text-muted leading-relaxed">
          Nos enfocamos en entender tu negocio para crear soluciones tecnológicas reales, ágiles y funcionales.
        </p>
      </div>

      <div className="flex flex-col gap-16 max-w-6xl mx-auto">
        {/* Row Katia */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 text-left even:md:flex-row-reverse">
          <div className="flex-none w-full md:w-[30%] max-w-[350px]">
            <img src="/images/katia.jpeg" alt="Katia Aguilar" className="w-full rounded-xl shadow-lg object-cover aspect-[4/3]" />
          </div>
          <div className="flex-1 p-4">
            <h3 className="text-3xl md:text-4xl text-primary font-caveat mb-4">Katia Aguilar Calderón</h3>
            <p className="text-lg text-muted leading-relaxed">
              Desarrolladora de software enfocada en la Ingeniería de Software, Frontend y Bases de Datos. Como responsable de la estructuración del trabajo, Katia asegura que cada proyecto se ejecute con precisión metodológica. A través de un trato directo e integral con el cliente, traduce requerimientos complejos en interfaces web creativas y arquitecturas de datos sólidas, garantizando plataformas intuitivas y altamente organizadas.
            </p>
          </div>
        </div>

        {/* Row Julio */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 text-left even:md:flex-row-reverse">
          <div className="flex-none w-full md:w-[30%] max-w-[350px]">
            <img src="/images/julio.jpeg" alt="Julio Araujo" className="w-full rounded-xl shadow-lg object-cover aspect-[4/3]" />
          </div>
          <div className="flex-1 p-4">
            <h3 className="text-3xl md:text-4xl text-primary font-caveat mb-4">Julio César Araujo Hernández</h3>
            <p className="text-lg text-muted leading-relaxed">
              Desarrollador Full-Stack y arquitecto principal del Backend y la integración Hardware-Software. Con un enfoque analítico y una fuerte vocación para el diseño de nuevas soluciones técnicas, Julio construye el núcleo lógico y operativo de cada sistema. Su especialidad es el manejo de infraestructura de servidores y la comunicación con dispositivos físicos, creando herramientas escalables, seguras y de alto rendimiento para operaciones complejas.
            </p>
          </div>
        </div>
      </div>

      {/* Tecnologías */}
      <div className="mt-24 text-center">
        <h4 className="text-main text-2xl font-semibold mb-10">Tecnologías que dominamos:</h4>
        <div className="flex flex-wrap justify-center gap-10 max-w-5xl mx-auto">
          {techData.map((tech, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <img src={tech.icon} alt={tech.name} className="w-12 h-12" />
              <span className="font-semibold text-sm text-muted">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;