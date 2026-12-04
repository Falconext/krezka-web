import { Check, X } from 'lucide-react';

// Cómo despacha hoy un negocio que vende por redes, frente a hacerlo en Krezka.
const antes = [
  'Facturas en un sistema y creas la guía en la web de Shalom u Olva',
  'Copias nombre, DNI, celular y agencia a mano, envío por envío',
  'Escribes el rótulo a mano o lo armas en Word',
  'Tu cliente pregunta "¿ya llegó?" y tú revisas la web del courier',
  'No sabes qué paquetes siguen sin recoger en la agencia',
];

const ahora = [
  'La venta, la boleta y el despacho viven en el mismo lugar',
  'Los datos del cliente pasan solos a la guía del courier',
  'Rótulos listos para imprimir, uno por paquete',
  'Cada envío muestra su estado y le avisas al cliente por WhatsApp',
  'Ves los paquetes sin recoger y los entregados del día',
];

const EnAntesDespues = () => (
  <section className="bg-white px-4 py-20 sm:px-6 md:py-28 lg:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="text-center">
        <span className="inline-flex rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-500">El problema</span>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          Despachar no debería tomarte la tarde
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 md:text-lg">
          Si vendes por WhatsApp o redes y envías a provincia, seguro conoces esta rutina.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-9">
          <h3 className="text-lg font-bold text-slate-500">Sin un sistema de envíos</h3>
          <ul className="mt-6 space-y-4">
            {antes.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-slate-500">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-500">
                  <X size={13} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-[#6c5ce7] p-7 text-white shadow-xl shadow-[#6c5ce7]/25 md:p-9">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-[70px]" />
          <h3 className="relative text-lg font-bold">Con Krezka</h3>
          <ul className="relative mt-6 space-y-4">
            {ahora.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-white/90">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#6c5ce7]">
                  <Check size={13} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default EnAntesDespues;
