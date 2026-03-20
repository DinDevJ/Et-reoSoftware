import { useServices } from '../hooks/useServices';

const Contact = () => {
  const { aMedida } = useServices();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contacto" className="bg-bgMain text-center py-32 px-4 max-w-[650px] mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-12 text-main">¿Tienes un proyecto en mente?</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
        <div className="w-full">
          <select id="select-servicio" required className="w-full p-4 border border-gray-300 rounded-lg text-lg text-main bg-gray-50 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-500/15 cursor-pointer appearance-none">
            <option value="">Selecciona un servicio a cotizar...</option>
            <option value="Dudas Generales">Dudas generales / Otro proyecto</option>
            {aMedida.map((servicio, index) => (
              <option key={index} value={servicio.name}>{servicio.name}</option>
            ))}
          </select>
        </div>
        
        <div className="w-full">
          <input type="text" placeholder="Tu Nombre o el de tu Empresa" required className="w-full p-4 border border-gray-300 rounded-lg text-lg text-main bg-gray-50 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-500/15" />
        </div>
        
        <div className="w-full">
          <input type="email" placeholder="Tu Correo Electrónico" required className="w-full p-4 border border-gray-300 rounded-lg text-lg text-main bg-gray-50 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-500/15" />
        </div>
        
        <div className="w-full">
          <textarea placeholder="Cuéntanos un poco de los requerimientos de tu proyecto..." rows={4} required className="w-full p-4 border border-gray-300 rounded-lg text-lg text-main bg-gray-50 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-500/15 resize-y"></textarea>
        </div>
        
        <button type="submit" className="w-full bg-primary text-white p-4 rounded-lg font-semibold text-lg hover:bg-primaryHover transition-colors mt-2">
          Enviar Solicitud
        </button>
      </form>
    </section>
  );
};

export default Contact;