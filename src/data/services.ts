import type { Servicio } from '../types';

export const productosSaaS: Servicio[] = [
    { name: 'GymSystem: Licencia de Gestión', description: 'Control de membresías, pagos y acceso biométrico para gimnasios.', price: 1500, isMonthly: true, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/dumbbell.svg' },
    { name: 'Monarca: Logística y Monitoreo', description: 'Generación de rutas y monitoreo de empleados para agencias.', price: 2500, isMonthly: true, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/map.svg' },
    { name: 'FerreApp: Punto de Venta', description: 'Control de inventario, ventas y facturación para ferreterías.', price: 1200, isMonthly: true, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/hammer.svg' }
];

export const serviciosMedidaBase: Servicio[] = [
    { name: 'Desarrollo de Apps Móviles Nativas', description: 'Creación de aplicaciones para iOS y Android.', price: 20000, isMonthly: false, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/smartphone.svg' },
    { name: 'Sistemas Web con Base de Datos', description: 'Plataformas web completas escalables.', price: 15000, isMonthly: false, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/database.svg' },
    { name: 'Desarrollo Web Frontend', description: 'Landing pages estáticas y optimizadas.', price: 2500, isMonthly: false, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/layout-template.svg' },
    { name: 'Aplicaciones de Escritorio', description: 'Software robusto para Windows y macOS.', price: 5000, isMonthly: false, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/monitor.svg' },
    { name: 'Sistemas IoT y Seguridad', description: 'Hardware y software para monitoreo o control de accesos.', price: 10000, isMonthly: false, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/cpu.svg' },
    { name: 'Diseño de Interfaces (UI/UX)', description: 'Prototipado e investigación de experiencia de usuario.', price: 950, isMonthly: false, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/pen-tool.svg' },
    { name: 'Creación de APIs RESTful', description: 'Microservicios seguros de alto rendimiento.', price: 1300, isMonthly: false, icon: 'https://cdn.jsdelivr.net/npm/lucide-static@0.320.0/icons/plug-2.svg' }
];