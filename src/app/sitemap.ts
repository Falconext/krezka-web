import type { MetadataRoute } from 'next';
import { BRAND } from '@/lib/branding';

// Páginas públicas que Google debe encontrar. Las internas (brochure, checkout,
// tiendas de clientes) quedan fuera a propósito.
const PAGINAS: { ruta: string; prioridad: number }[] = [
  { ruta: '', prioridad: 1 },
  { ruta: '/sistemas', prioridad: 0.9 },
  { ruta: '/envios-shalom-olva', prioridad: 0.9 },
  { ruta: '/empresarial', prioridad: 0.8 },
  { ruta: '/ventas-ia', prioridad: 0.8 },
  { ruta: '/resellers', prioridad: 0.5 },
  { ruta: '/privacidad', prioridad: 0.2 },
  { ruta: '/libro-de-reclamaciones', prioridad: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map(({ ruta, prioridad }) => ({
    url: `${BRAND.website}${ruta}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: prioridad,
  }));
}
