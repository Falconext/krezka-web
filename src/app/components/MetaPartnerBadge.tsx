import { BadgeCheck } from 'lucide-react';

type Props = {
  /** 'oscuro': va sobre fondo oscuro, así que el sello (texto oscuro) lleva placa blanca. */
  fondo?: 'claro' | 'oscuro';
  className?: string;
  /** Alto del sello en px. */
  alto?: number;
};

/**
 * Sello "Proveedor de tecnología aprobado por Meta". Krezka es Tech Provider,
 * no Meta Business Partner: por eso va en texto y no con el arte de Business
 * Partner, que Meta solo deja usar a sus socios.
 */
export default function MetaPartnerBadge({ fondo = 'claro', className = '', alto = 36 }: Props) {
  const sello = (
    <span
      className="inline-flex items-center gap-2 text-left text-slate-900"
      style={{ height: alto }}
      aria-label="Proveedor de tecnología aprobado por Meta"
    >
      <BadgeCheck className="shrink-0 text-[#0866FF]" style={{ width: alto * 0.78, height: alto * 0.78 }} aria-hidden />
      <span className="flex flex-col leading-tight">
        <span className="font-bold" style={{ fontSize: alto * 0.38 }}>Proveedor de tecnología</span>
        <span className="font-medium text-slate-600" style={{ fontSize: alto * 0.3 }}>aprobado por Meta</span>
      </span>
    </span>
  );

  if (fondo === 'oscuro') {
    return (
      <span className={`inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-lg shadow-black/20 ${className}`}>
        {sello}
      </span>
    );
  }
  return <span className={`inline-flex items-center ${className}`}>{sello}</span>;
}
