import { BRAND } from '@/lib/branding';

// Precios + IGV de los planes con tienda avanzada (mismos que la portada).
// Empresarial Plus no tiene precio de lista: se cotiza a medida.
export const EMPRESARIAL = { nombre: 'Empresarial', mensual: 129.9 };
export const PLUS = { nombre: 'Empresarial Plus', mensual: null as number | null };
export const INSTALACION = 50;

export const waEmpresarial = (plan: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    `Hola, quiero el plan ${plan} de ${BRAND.name} con la tienda avanzada.`
  )}`;

export const waCotizar = (plan: string) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    `Hola, quiero una cotización del plan ${plan} de ${BRAND.name}.`
  )}`;
