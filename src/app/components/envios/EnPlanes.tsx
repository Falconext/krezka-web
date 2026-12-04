import { Check, Info } from 'lucide-react';
import { AVISO_SHALOM, AVISO_SHALOM_RESPALDO } from '@/lib/public-pricing';
import { CORPORATIVO, NEGOCIO, waEnvios } from './datos';

const planes = [
  {
    plan: NEGOCIO,
    resumen: 'Para empezar a ordenar tus envíos.',
    destacado: false,
    puntos: [
      'Registras el envío Shalom u Olva en la misma venta',
      'Excel de carga masiva de Shalom Pro, listo para subir',
      'Seguimiento de cada despacho y rótulos',
      'Comprobantes SUNAT ilimitados',
      'Tienda virtual con recojo en agencia',
      `${NEGOCIO.usersLabel} y ${NEGOCIO.sedesLabel}`,
    ],
  },
  {
    plan: CORPORATIVO,
    resumen: 'Para despachar todos los días sin digitar nada.',
    destacado: true,
    puntos: [
      'Todo lo del plan Negocio',
      'Creas la guía de Shalom y de Olva desde el sistema, con tu propia cuenta',
      'Etiquetas del courier y clave de recojo sin salir de Krezka',
      'Cotiza Olva y busca la agencia más cercana a tu cliente',
      'Varias sedes con traslados entre sucursales',
      `${CORPORATIVO.usersLabel} y ${CORPORATIVO.sedesLabel}`,
    ],
  },
];

const EnPlanes = () => (
  <section id="planes-envios" className="scroll-mt-24 bg-[#f6f6fe] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
    <div className="mx-auto max-w-5xl">
      <div className="text-center">
        <span className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-500">Precios</span>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          Envíos y facturación, en un solo pago
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 md:text-lg">
          Sin comisión por envío ni por venta. Lo que cobra el courier lo pagas directo a Shalom u Olva, como siempre.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {planes.map(({ plan, resumen, destacado, puntos }) => (
          <div
            key={plan.id}
            className={`relative flex flex-col overflow-hidden rounded-3xl p-7 md:p-9 ${
              destacado
                ? 'bg-[#6c5ce7] text-white shadow-xl shadow-[#6c5ce7]/25'
                : 'border border-slate-200 bg-white text-slate-900'
            }`}
          >
            {destacado && (
              <span className="mb-4 self-start rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider sm:absolute sm:right-6 sm:top-6 sm:mb-0">
                Guías automáticas
              </span>
            )}
            <h3 className="text-xl font-extrabold">Plan {plan.name}</h3>
            <p className={`mt-1 text-sm ${destacado ? 'text-white/75' : 'text-slate-500'}`}>{resumen}</p>
            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight">S/ {plan.monthly.toFixed(2)}</span>
              <span className={`text-sm font-semibold ${destacado ? 'text-white/70' : 'text-slate-400'}`}>+ IGV al mes</span>
            </p>
            <ul className="mt-7 flex-1 space-y-3.5">
              {puntos.map((t) => (
                <li key={t} className={`flex gap-3 text-[15px] leading-snug ${destacado ? 'text-white/90' : 'text-slate-600'}`}>
                  <Check size={18} strokeWidth={2.6} className={`mt-0.5 shrink-0 ${destacado ? 'text-white' : 'text-[#6c5ce7]'}`} />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={waEnvios(`el plan ${plan.name} con envíos por Shalom y Olva`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold transition-all ${
                destacado
                  ? 'bg-white text-[#6c5ce7] hover:bg-white/90'
                  : 'bg-[#6c5ce7] text-white shadow-lg shadow-[#6c5ce7]/30 hover:bg-[#5b4bd6]'
              }`}
            >
              Quiero el plan {plan.name}
            </a>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Instalación de S/ 50 + IGV, pago único, gratis si pagas el año.{' '}
        <a href="/#planes" className="font-semibold text-[#6c5ce7] hover:underline">
          Ver todos los planes
        </a>
      </p>

      {/* Se dice tal cual cómo es la conexión con Shalom: no depende de Krezka. */}
      <div className="mt-10 flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-left md:p-6">
        <Info size={20} className="mt-0.5 shrink-0 text-amber-600" />
        <p className="text-sm leading-relaxed text-amber-900">
          <strong>Sobre Shalom:</strong> {AVISO_SHALOM} {AVISO_SHALOM_RESPALDO}
        </p>
      </div>
    </div>
  </section>
);

export default EnPlanes;
