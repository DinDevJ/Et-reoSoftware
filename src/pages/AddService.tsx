import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useServices } from '../hooks/useServices';
import type { Servicio } from '../types';

const AddService = () => {
  const navigate = useNavigate();
  const { agregarServicio } = useServices();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    type: 'false',
    icon: ''
  });

  // Estado para los errores
  const [errors, setErrors] = useState<string[]>([]);

  // Manejador de cambios en los inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    // Limpiamos errores si el usuario empieza a escribir
    if (errors.length > 0) setErrors([]);
  };

  // Manejador del envío del formulario (Validaciones Actividad 2)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    const nameVal = formData.name.trim();
    const descVal = formData.description.trim();
    const priceVal = parseFloat(formData.price);
    const iconVal = formData.icon.trim();

    // Validaciones
    if (!nameVal) newErrors.push('El campo "Nombre del Servicio" es obligatorio.');
    if (!descVal) newErrors.push('La descripción es requerida (min. 10 caracteres recomendados).');
    if (isNaN(priceVal) || priceVal <= 0) newErrors.push('El precio debe ser un monto válido mayor a $0 MXN.');
    if (iconVal && !iconVal.startsWith('http')) newErrors.push('Si agregas una imagen, la URL debe comenzar con http o https.');

    // Si hay errores, los mostramos y detenemos el envío
    if (newErrors.length > 0) {
      setErrors(newErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Formamos el objeto del nuevo servicio
    const nuevoServicio: Servicio = {
      name: nameVal,
      description: descVal,
      price: priceVal,
      isMonthly: formData.type === 'true',
      icon: iconVal || 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/image.svg'
    };

    // Usamos el Hook para guardar en LocalStorage (Hace el JSON.stringify internamente)
    agregarServicio(nuevoServicio);

    // Redirigimos al inicio para ver el resultado
    navigate('/#servicios');
  };

  return (
    <div className="min-h-screen bg-bgMain font-sans">
      {/* Navbar simplificada */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 bg-bgMain sticky top-0 z-50 shadow-sm">
        <Link to="/"><img src="/images/puro.png" alt="Etéreo Logo" className="h-12 logo-filter" /></Link>
        <Link to="/" className="text-muted font-semibold hover:text-primary transition-colors text-[0.95rem]">
          ← Regresar al Inicio
        </Link>
      </nav>

      {/* Contenedor del Formulario */}
      <main className="max-w-[600px] mx-auto mt-16 mb-24 p-10 bg-bgMain rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.05)] border border-gray-200">
        <h2 className="text-3xl font-extrabold text-main text-center mb-8">Agregar Nuevo Servicio</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Nombre */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-semibold text-main text-[0.95rem]">Nombre del Servicio</label>
            <input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="Ej. Implementación de IA empresariales" className={`w-full p-4 border rounded-lg text-base bg-gray-50 focus:outline-none focus:bg-white focus:ring-4 transition-all ${errors.some(e => e.includes('Nombre')) ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-300 focus:border-primary focus:ring-blue-100'}`} />
          </div>

          {/* Descripción */}
          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="font-semibold text-main text-[0.95rem]">Descripción</label>
            <textarea id="description" rows={4} value={formData.description} onChange={handleChange} placeholder="Breve explicación del servicio que se ofrecerá..." className={`w-full p-4 border rounded-lg text-base bg-gray-50 focus:outline-none focus:bg-white focus:ring-4 transition-all resize-y ${errors.some(e => e.includes('descripción')) ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-300 focus:border-primary focus:ring-blue-100'}`} />
          </div>

          {/* Precio */}
          <div className="flex flex-col gap-2">
            <label htmlFor="price" className="font-semibold text-main text-[0.95rem]">Precio (MXN)</label>
            <input type="number" id="price" min="0" step="any" value={formData.price} onChange={handleChange} placeholder="Ej. 5000" className={`w-full p-4 border rounded-lg text-base bg-gray-50 focus:outline-none focus:bg-white focus:ring-4 transition-all ${errors.some(e => e.includes('precio')) ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-300 focus:border-primary focus:ring-blue-100'}`} />
          </div>

          {/* Tipo de Cobro */}
          <div className="flex flex-col gap-2">
            <label htmlFor="type" className="font-semibold text-main text-[0.95rem]">Categoría y Tipo de Cobro</label>
            <select id="type" value={formData.type} onChange={handleChange} className="w-full p-4 border border-gray-300 rounded-lg text-base bg-gray-50 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-blue-100 cursor-pointer appearance-none">
              <option value="true">SaaS / Mensualidad</option>
              <option value="false">Pago Único / Desarrollo a Medida</option>
            </select>
          </div>

          {/* Icono */}
          <div className="flex flex-col gap-2">
            <label htmlFor="icon" className="font-semibold text-main text-[0.95rem]">URL de la Imagen / Ícono (Opcional)</label>
            <input type="url" id="icon" value={formData.icon} onChange={handleChange} placeholder="Ej. https://ejemplo.com/icono.png" className={`w-full p-4 border rounded-lg text-base bg-gray-50 focus:outline-none focus:bg-white focus:ring-4 transition-all ${errors.some(e => e.includes('URL')) ? 'border-red-400 bg-red-50 focus:ring-red-200' : 'border-gray-300 focus:border-primary focus:ring-blue-100'}`} />
          </div>

          {/* Contenedor de Errores */}
          {errors.length > 0 && (
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-md mt-2 animate-[fadeIn_0.3s_ease-in-out]">
              <h4 className="text-red-800 font-semibold mb-2">Oops! Hay errores en el formulario:</h4>
              <ul className="list-disc pl-6 text-red-700 mb-3 space-y-1">
                {errors.map((err, i) => <li key={i}>{err}</li>)}
              </ul>
              <p className="text-red-900 text-sm font-medium mt-3 border-t border-red-200 pt-3">
                Sugerencia: Revisa los recuadros marcados en rojo. Asegúrate de rellenar todo el texto y poner un precio numérico positivo sin comas extra.
              </p>
            </div>
          )}

          {/* Botón Guardar */}
          <button type="submit" className="w-full bg-primary text-white p-4 rounded-lg font-semibold text-lg hover:bg-primaryHover transition-colors mt-4">
            Guardar Nuevo Servicio
          </button>
        </form>
      </main>
    </div>
  );
};

export default AddService;