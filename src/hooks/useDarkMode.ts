import { useEffect, useState } from 'react';

export const useDarkMode = () => {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('theme');
        // Si hay algo guardado, respetamos la elección del usuario.
        // Si NO hay nada (primera vez), forzamos TRUE para que el switch esté checked.
        if (saved !== null) {
            return saved === 'dark';
        }
        return true; // <--- DEFAULT: Modo Oscuro habilitado
    });

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDark) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const toggleDark = () => setIsDark(!isDark);

    return { isDark, toggleDark };
};