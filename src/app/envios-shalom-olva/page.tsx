import type { Metadata } from 'next';
import { BRAND } from '@/lib/branding';
import { ScrollProgressBar } from '../ui/background-effects';
import EnHero from '../components/envios/EnHero';
import EnAntesDespues from '../components/envios/EnAntesDespues';
import EnPasos from '../components/envios/EnPasos';
import EnFunciones from '../components/envios/EnFunciones';
import EnPlanes from '../components/envios/EnPlanes';
import EnFaq from '../components/envios/EnFaq';
import EnCta from '../components/envios/EnCta';
import { NEGOCIO, PREGUNTAS_ENVIOS } from '../components/envios/datos';

const RUTA = '/envios-shalom-olva';
const TITULO = 'Sistema de envíos con Shalom y Olva, seguimiento y facturación SUNAT';
const DESCRIPCION = `Vende, emite tu boleta o factura SUNAT, crea la guía de Shalom u Olva, imprime el rótulo y sigue cada envío en un solo sistema. Para negocios que venden por redes y envían a todo el Perú. Desde S/ ${NEGOCIO.monthly.toFixed(2)} + IGV al mes.`;

export const metadata: Metadata = {
  // Título corto para que Google no lo corte; el largo va en el H1 y en OG.
  title: { absolute: `Sistema de envíos Shalom y Olva con facturación SUNAT | ${BRAND.name}` },
  description: DESCRIPCION,
  keywords: [
    'sistema de envíos shalom',
    'sistema con shalom y olva',
    'integración shalom',
    'integración olva courier',
    'seguimiento de envíos perú',
    'rastreo de envíos shalom olva',
    'guía shalom desde sistema',
    'facturación electrónica con envíos',
    'sistema para tiendas que envían a provincia',
    'courier perú sistema',
  ],
  alternates: { canonical: RUTA },
  openGraph: {
    title: `${TITULO} | ${BRAND.name}`,
    description: DESCRIPCION,
    url: RUTA,
    type: 'website',
    locale: 'es_PE',
  },
};

// Datos estructurados: las preguntas son las mismas que se ven en la página.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PREGUNTAS_ENVIOS.map(({ p, r }) => ({
    '@type': 'Question',
    name: p,
    acceptedAnswer: { '@type': 'Answer', text: r },
  })),
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: BRAND.website },
    { '@type': 'ListItem', position: 2, name: 'Envíos Shalom y Olva', item: `${BRAND.website}${RUTA}` },
  ],
};

export default function EnviosShalomOlvaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <ScrollProgressBar />
      <main className="font-inter-tight relative overflow-hidden bg-white text-slate-900">
        <EnHero />
        <EnAntesDespues />
        <EnPasos />
        <EnFunciones />
        <EnPlanes />
        <EnFaq />
        <EnCta />
      </main>
    </>
  );
}
