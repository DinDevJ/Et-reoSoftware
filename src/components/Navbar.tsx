import { Link } from 'react-router-dom';
import { useDarkMode } from '../hooks/useDarkMode'; // Importamos el hook

const Navbar = () => {
  const { isDark, toggleDark } = useDarkMode(); // Usamos la lógica

  const links = [
    { texto: 'Inicio', url: '/' },
    { texto: 'Servicios', url: '/#servicios' },
    { texto: 'Nosotros', url: '/#nosotros' },
    { texto: 'Agregar Servicio', url: '/alta' },
    { texto: 'Contacto', url: '/#contacto' }
  ];

  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-3 bg-bgMain sticky top-0 z-50 shadow-sm transition-colors duration-300">
      <Link to="/">
        <img src="/images/puro.png" alt="Etéreo Logo" className="h-12 cursor-pointer logo-filter" />
      </Link>

      <ul className="hidden md:flex list-none gap-10">
        {links.map((item, index) => (
          <li key={index}>
            <a href={item.url} className="no-underline text-main font-medium text-[0.95rem] hover:text-primary transition-colors">
              {item.texto}
            </a>
          </li>
        ))}
      </ul>

      {/* Switch Conectado */}
<div className="toggle-switch hidden sm:block">
  <label className="switch-label">
    <input 
      type="checkbox" 
      className="checkbox" 
      checked={isDark} // Controlado por el estado inicial (true)
      onChange={toggleDark} 
    />
    <span className="slider"></span>
  </label>
</div>
    </nav>
  );
};

export default Navbar;