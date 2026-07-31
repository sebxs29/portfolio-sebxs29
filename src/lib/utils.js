import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// COMBINA CLASES DE TAILWIND Y RESUELVE CONFLICTOS ENTRE ESTILOS
export function cn(...inputs) {
    return twMerge(clsx(inputs))
}