import { CircleHelp } from 'lucide-react';
import { PREGUNTAS_ENVIOS } from './datos';

const EnFaq = () => (
  <section className="bg-white px-4 py-20 sm:px-6 md:py-28 lg:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">Preguntas frecuentes sobre envíos</h2>
        <p className="mt-4 text-base text-slate-500 md:text-lg">¿Te queda otra duda? Escríbenos por WhatsApp.</p>
      </div>
      <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {PREGUNTAS_ENVIOS.map(({ p, r }) => (
          <div key={p} className="flex gap-4">
            <CircleHelp size={22} className="mt-0.5 shrink-0 text-[#6c5ce7]" />
            <div>
              <h3 className="font-bold text-slate-900">{p}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{r}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EnFaq;
