const pasos = [
  {
    n: '1',
    titulo: 'Vendes y facturas',
    texto: 'En el punto de venta, en tu tienda virtual o desde un pedido de WhatsApp. La boleta o factura sale a SUNAT al momento.',
  },
  {
    n: '2',
    titulo: 'Eliges el courier',
    texto: 'Shalom, Olva, tu motorizado u otro courier. Escoges la agencia de destino y el sistema toma los datos del cliente.',
  },
  {
    n: '3',
    titulo: 'Guía y rótulo',
    texto: 'Se crea la guía del courier y el rótulo del paquete. Si la mercadería lo pide, también la guía de remisión SUNAT.',
  },
  {
    n: '4',
    titulo: 'Sigues el envío',
    texto: 'Ves qué está en tránsito, qué falta recoger y qué ya se entregó, y le avisas a tu cliente con su clave de recojo.',
  },
];

const EnPasos = () => (
  <section className="bg-[#f6f6fe] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="text-center">
        <span className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-500">Cómo funciona</span>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          De la venta a la agencia en cuatro pasos
        </h2>
      </div>

      <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pasos.map(({ n, titulo, texto }) => (
          <li key={n} className="rounded-3xl border border-white bg-white p-7 shadow-[0_20px_50px_-30px_rgba(75,63,190,0.35)]">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6c5ce7] text-sm font-extrabold text-white">{n}</span>
            <h3 className="mt-5 text-lg font-bold text-slate-900">{titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{texto}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default EnPasos;
