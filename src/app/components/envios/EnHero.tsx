import Image from 'next/image';
import { ChevronRight, PackageCheck, ReceiptText, Truck } from 'lucide-react';
import panel from '@/app/public/assets/sistema/tour-shalom.webp';
import { NEGOCIO, waEnvios } from './datos';

// Lo que ve el dueño en el panel mientras despacha el día.
const avisos = [
  { Icon: ReceiptText, texto: 'Boleta aceptada por SUNAT', sub: 'B001-3150 · S/ 189.00', pos: '-left-3 top-[18%] sm:-left-12', color: 'from-[#7b6af2] to-[#5b4bd6]', delay: '0s' },
  { Icon: Truck, texto: 'Guía Shalom creada', sub: 'Agencia Arequipa · clave lista', pos: '-right-3 top-[6%] sm:-right-12', color: 'from-[#f97316] to-[#e11d48]', delay: '0.9s' },
  { Icon: PackageCheck, texto: 'Pedido entregado', sub: 'Olva · Trujillo', pos: '-right-3 bottom-[12%] sm:-right-10', color: 'from-emerald-500 to-emerald-600', delay: '1.8s' },
];

const EnHero = () => (
  <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#ecebfd] via-[#f6f6fe] to-white" />
    <div className="pointer-events-none absolute left-1/2 top-40 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#6c5ce7]/15 blur-[130px]" />

    <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
      <span className="kz-reveal inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
        <span className="rounded-full bg-[#6c5ce7] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Envíos</span>
        Shalom · Olva · reparto propio
      </span>
      <h1
        className="kz-reveal mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.6rem]"
        style={{ animationDelay: '0.06s' }}
      >
        Envíos por Shalom y Olva con{' '}
        <span className="bg-gradient-to-r from-[#7b6af2] to-[#5b4bd6] bg-clip-text text-transparent">
          seguimiento y facturación SUNAT
        </span>{' '}
        en un solo sistema
      </h1>
      <p className="kz-reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-500 md:text-lg" style={{ animationDelay: '0.12s' }}>
        Vendes, emites la boleta o factura, creas la guía del courier, imprimes el rótulo y sigues cada paquete
        hasta que tu cliente lo recoge. Sin pasar datos de un sistema a otro ni perseguir envíos por WhatsApp.
      </p>

      <div className="kz-reveal mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row" style={{ animationDelay: '0.18s' }}>
        <a
          href={waEnvios()}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6c5ce7] px-8 py-4 text-[15px] font-semibold text-white shadow-lg shadow-[#6c5ce7]/30 transition-all hover:scale-[1.03] hover:bg-[#5b4bd6] sm:w-auto"
        >
          Pedir una demo gratis
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="#planes-envios"
          className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white/80 px-8 py-4 text-[15px] font-semibold text-slate-800 transition-all hover:bg-white sm:w-auto"
        >
          Desde S/ {NEGOCIO.monthly.toFixed(2)} + IGV al mes
        </a>
      </div>

      <div className="kz-reveal-scale relative mx-auto mt-16 max-w-5xl" style={{ animationDelay: '0.24s' }}>
        <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[#6c5ce7]/25 via-white to-emerald-300/25 blur-2xl" />
        <div className="overflow-hidden rounded-[1.5rem] border border-white bg-white shadow-[0_50px_100px_-30px_rgba(75,63,190,0.45)] ring-1 ring-black/5 sm:rounded-[2rem]">
          <Image
            src={panel}
            alt="Panel de ventas de Krezka con operaciones logísticas: picking, packing, rótulos, carga masiva a Shalom y envíos en tránsito y entregados"
            priority
            quality={90}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full"
          />
        </div>

        {avisos.map((a) => (
          <div key={a.texto} className={`absolute z-10 hidden sm:block ${a.pos}`}>
            <div
              className="kz-float-x flex items-center gap-3 rounded-2xl border border-white bg-white/95 py-2.5 pl-2.5 pr-4 text-left shadow-xl shadow-slate-400/25 backdrop-blur-md"
              style={{ animationDelay: a.delay }}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white ${a.color}`}>
                <a.Icon size={17} strokeWidth={2.4} />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-tight text-slate-900">{a.texto}</span>
                <span className="block text-[11.5px] text-slate-500">{a.sub}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EnHero;
