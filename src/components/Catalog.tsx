import { useRef } from 'react';
import { useServices } from '../hooks/useServices';
import type { Servicio } from '../types';

// Sub-componente del Carrusel (Se usa 2 veces, código limpio)
const Carousel = ({ title, data }: { title: string, data: Servicio[] }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (trackRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      trackRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-main ml-[5%] mb-6">{title}</h2>
      <div className="relative flex items-center">
        <button onClick={() => scroll('left')} className="absolute left-[2%] z-10 w-11 h-11 bg-[#2a2a35] text-white rounded-full flex justify-center items-center text-xl hover:bg-primary transition-colors shadow-md shadow-black/30">
          &#10094;
        </button>

        <div ref={trackRef} className="flex overflow-x-auto snap-x snap-mandatory gap-5 px-[5%] py-5 hide-scrollbar scroll-smooth w-full">
          {data.map((item, index) => (
            <div key={index} className={`flex-none w-[300px] snap-center bg-white rounded-lg p-6 flex flex-col transition-transform duration-200 border border-gray-100 hover:-translate-y-1 hover:shadow-xl ${item.price > 1000 ? 'border-t-[5px] border-t-[#00a650]' : ''}`}>
              <img src={item.icon} alt={item.name} className="w-[50px] h-[50px] mb-5 object-contain logo-filter" />
              
              <div className="text-[1.8rem] font-medium text-[#333] mb-1">
                {item.price > 1000 ? (
                  <span className="text-[#00a650]">
                    {item.isMonthly ? '' : '+ '}{new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(item.price)}
                  </span>
                ) : (
                  <span>
                    {item.isMonthly ? '' : '+ '}{new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(item.price)}
                  </span>
                )}
                <span className="text-[0.85rem] text-[#999] font-normal">{item.isMonthly ? ' / mes' : ' MXN'}</span>
              </div>

              {item.price > 1000 && <span className="text-[#00a650] text-xs font-bold mb-4 uppercase tracking-wide">Destacado</span>}

              <h3 className="text-[1.1rem] text-[#333] font-semibold leading-tight mb-2.5">{item.name}</h3>
              <p className="text-[0.9rem] text-[#666] leading-relaxed flex-grow">{item.description}</p>

             <a
                href={item.isMonthly ? '#' : '#contacto'}
                onClick={(e) => {
                  if (item.isMonthly) {
                    e.preventDefault();
                    alert(`Próximamente: Pasarela de pago directa para ${item.name}`);
                  } else {
                    const select = document.getElementById('select-servicio') as HTMLSelectElement;
                    if (select) select.value = item.name;
                  }
                }}
                className={`mt-5 w-full text-center py-2.5 rounded-md font-semibold text-[0.95rem] block transition-opacity hover:opacity-80 ${
                  item.isMonthly 
                    ? 'bg-[var(--color-primary)] text-white' 
                    : 'bg-[#F3F4F6] text-[var(--text-main)]'
                }`}
              >
                {item.isMonthly ? 'Adquirir Licencia' : 'Cotizar Proyecto'}
              </a>
            </div>
          ))}
        </div>

        <button onClick={() => scroll('right')} className="absolute right-[2%] z-10 w-11 h-11 bg-[#2a2a35] text-white rounded-full flex justify-center items-center text-xl hover:bg-primary transition-colors shadow-md shadow-black/30">
          &#10095;
        </button>
      </div>
    </div>
  );
};

// Componente Principal
const Catalog = () => {
  const { saas, aMedida } = useServices(); // Leemos los datos de nuestro Hook
  
  return (
    <section id="servicios" className="bg-[#EBEBEB] py-24 overflow-hidden">
      <Carousel title="Nuestros Productos (SaaS)" data={saas} />
      <Carousel title="Desarrollo a Medida" data={aMedida} />
    </section>
  );
};

export default Catalog;