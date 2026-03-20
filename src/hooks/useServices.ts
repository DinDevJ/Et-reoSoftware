import { useState, useEffect } from 'react';
import type { Servicio } from '../types';
import { productosSaaS, serviciosMedidaBase } from '../data/services';

export const useServices = () => {
    const [saas, setSaas] = useState<Servicio[]>(productosSaaS);
    const [aMedida, setAMedida] = useState<Servicio[]>(serviciosMedidaBase);

    useEffect(() => {
        const guardados = localStorage.getItem('serviciosNuevos');
        if (guardados) {
            const parsed = JSON.parse(guardados);
            setAMedida([...serviciosMedidaBase, ...parsed]);
        }
    }, []);

    const agregarServicio = (nuevoServicio: Servicio) => {
        const guardados = localStorage.getItem('serviciosNuevos');
        let listaActualizada: Servicio[] = [];
        
        if (guardados) {
            listaActualizada = JSON.parse(guardados);
        }
        
        listaActualizada.push(nuevoServicio);
        
        localStorage.setItem('serviciosNuevos', JSON.stringify(listaActualizada));
        
        setAMedida([...serviciosMedidaBase, ...listaActualizada]);
    };

    return { saas, aMedida, agregarServicio };
};