import { BRAND } from '@/lib/branding';
import { AVISO_SHALOM, AVISO_SHALOM_RESPALDO, PRICING_BASE_PLANS } from '@/lib/public-pricing';

// Precios + IGV de los planes con envíos (los mismos de la portada).
const plan = (id: string) => PRICING_BASE_PLANS.find((p) => p.id === id)!;
export const NEGOCIO = plan('plan-negocio');
export const CORPORATIVO = plan('plan-corporativo');

export const waEnvios = (detalle = 'enviar por Shalom y Olva desde el sistema') =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    `Hola, quiero una demo de ${BRAND.name} para ${detalle}.`
  )}`;

/**
 * Preguntas escritas con las palabras con las que la gente lo busca en Google.
 * Se muestran en la página y van tal cual en el JSON-LD (FAQPage): Google
 * exige que el texto marcado sea el mismo que ve el visitante.
 */
export const PREGUNTAS_ENVIOS = [
  {
    p: '¿Existe un sistema que junte Shalom, Olva, el seguimiento de envíos y la facturación electrónica?',
    r: `Sí. ${BRAND.name} es un sistema peruano que reúne en un solo lugar la venta, la boleta o factura electrónica SUNAT, la guía del courier (Shalom u Olva), el rótulo del paquete y el seguimiento de cada envío hasta que tu cliente lo recoge.`,
  },
  {
    p: '¿Puedo generar la guía de Shalom desde el sistema?',
    r: `Sí, desde el plan Corporativo: conectas tu propia cuenta de Shalom Pro y creas la guía desde la venta, sin volver a digitar los datos. En el plan Negocio registras el envío y descargas el Excel de carga masiva de Shalom Pro listo para subir. ${AVISO_SHALOM}`,
  },
  {
    p: '¿Y con Olva Courier?',
    r: 'También, igual que con Shalom. En el plan Negocio registras el envío de Olva en la venta; en Corporativo buscas la agencia Olva más cercana a tu cliente, cotizas, generas la guía y la etiqueta y sigues el paquete sin salir del sistema.',
  },
  {
    p: '¿Mi cliente puede saber dónde está su pedido?',
    r: 'Sí. Cada venta con despacho muestra su estado (por preparar, en tránsito, entregado) y, con tu WhatsApp conectado, le avisas al cliente con su número de orden y su clave de recojo.',
  },
  {
    p: '¿Funciona con otros couriers o con mi propio motorizado?',
    r: 'Sí. Puedes exportar tus envíos en el formato de otros couriers y llevar tu reparto propio: asignas al motorizado, registras lo que cobró contra entrega y ves qué pedidos siguen en camino.',
  },
  {
    p: '¿Necesito un sistema aparte para facturar?',
    r: `No. ${BRAND.name} emite boletas, facturas, notas de crédito y guías de remisión electrónicas ante SUNAT. La misma venta que facturas es la que despachas, así el stock y la caja cuadran solos.`,
  },
  {
    p: '¿Qué pasa si Shalom se cae o cambia su web?',
    r: AVISO_SHALOM_RESPALDO,
  },
  {
    p: '¿Cuánto cuesta?',
    r: `Desde S/ ${NEGOCIO.monthly.toFixed(2)} + IGV al mes con el plan Negocio, y S/ ${CORPORATIVO.monthly.toFixed(2)} + IGV con el plan Corporativo para crear las guías desde el sistema. Comprobantes ilimitados en ambos y sin comisión por envío.`,
  },
];
