import type { Metadata } from "next";
import Link from "next/link";
import { Banknote, HandCoins, ReceiptText, Smartphone } from "lucide-react";

export const metadata: Metadata = { title: "Movimientos" };

const options = [
  { title: "Fiados", detail: "Compras registradas a crédito.", query: "categoria=fiado&operacion=cargo", Icon: HandCoins },
  { title: "Por yapear", detail: "Compras con pago de Yape por confirmar.", query: "categoria=yape&operacion=cargo", Icon: Smartphone },
  { title: "Pagos de fiado", detail: "Abonos y cancelaciones registrados.", query: "categoria=fiado&operacion=pago", Icon: Banknote },
  { title: "Pagos de Yape", detail: "Cobros confirmados del saldo por yapear.", query: "categoria=yape&operacion=pago", Icon: ReceiptText },
];

export default function MovementsPage() {
  return (
    <>
      <div className="heading"><div><h1>Movimientos</h1><p>Registra un pendiente o consulta las operaciones por categoría.</p></div><Link className="button" href="/movimientos/nuevo">Registrar movimiento</Link></div>
      <div className="movement-options">
        {options.map(({ title, detail, query, Icon }) => (
          <Link className="panel operation" href={`/historial?${query}`} key={title}>
            <span className="row-icon received"><Icon size={23} aria-hidden="true" /></span>
            <div><h2>{title}</h2><p>{detail}</p></div>
          </Link>
        ))}
      </div>
    </>
  );
}
