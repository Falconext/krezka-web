import { Bike, FileSpreadsheet, MapPin, MessageCircle, PackageSearch, ReceiptText, ShoppingBag, Tag } from 'lucide-react';

const items = [
  { Icon: PackageSearch, titulo: 'Seguimiento de envíos', texto: 'Por preparar, en tránsito, sin recoger y entregados, por día y por courier.' },
  { Icon: Tag, titulo: 'Rótulos por paquete', texto: 'Imprime el rótulo con destinatario, agencia y número de orden, listo para pegar.' },
  { Icon: MapPin, titulo: 'Agencias Shalom y Olva', texto: 'Busca la agencia de destino por ciudad y deja el envío listo para ese punto.' },
  { Icon: MessageCircle, titulo: 'Avisos al cliente', texto: 'Con tu WhatsApp conectado, mandas el número de orden y la clave de recojo.' },
  { Icon: FileSpreadsheet, titulo: 'Carga masiva', texto: 'Descarga el Excel de Shalom Pro con todos los envíos del día y súbelo de una vez.' },
  { Icon: Bike, titulo: 'Reparto propio', texto: 'Asigna pedidos a tu motorizado y registra lo que cobró contra entrega.' },
  { Icon: ShoppingBag, titulo: 'Tienda virtual', texto: 'Tu cliente elige recojo en agencia Shalom u Olva al comprar en tu tienda online.' },
  { Icon: ReceiptText, titulo: 'Facturación SUNAT', texto: 'Boletas, facturas, notas y guías de remisión electrónicas en el mismo sistema.' },
];

const EnFunciones = () => (
  <section className="bg-white px-4 py-20 sm:px-6 md:py-28 lg:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="text-center">
        <span className="inline-flex rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-500">Todo incluido</span>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          Lo que necesitas para enviar a todo el Perú
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500 md:text-lg">
          Además del inventario, la caja y los reportes de tu negocio: el stock baja solo con cada venta que despachas.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
        {items.map(({ Icon, titulo, texto }) => (
          <div key={titulo} className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#6c5ce7] shadow-sm">
              <Icon size={20} />
            </span>
            <h3 className="mt-4 font-bold text-slate-900">{titulo}</h3>
            <p className="mx-auto mt-1.5 max-w-[240px] text-sm leading-relaxed text-slate-500">{texto}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EnFunciones;
