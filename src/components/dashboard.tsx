"use client";

import { Banknote, CalendarDays, ClipboardList, HandCoins, Smartphone, UsersRound } from "lucide-react";
import Link from "next/link";
import { MovementList } from "@/components/movement-list";
import { balances, dateInLima, soles } from "@/lib/demo";
import { useLedger } from "@/lib/local-ledger";

export function Dashboard({ today }: { today: string }) {
  const { clients, movements } = useLedger();
  const { fiado, yape } = balances(undefined, movements);
  const dateLabel = new Intl.DateTimeFormat("es-PE", { dateStyle: "long", timeZone: "America/Lima" }).format(new Date(today + "T12:00:00Z"));
  const total = fiado + yape;
  const collected = movements.filter((item) => item.operation === "pago" && dateInLima(item.date) === today)
    .reduce((sum, item) => sum + item.cents, 0);
  const debtors = clients.filter((client) => {
    const amounts = balances(client.id, movements);
    return amounts.fiado + amounts.yape > 0;
  }).length;
  const percent = total > 0 ? Math.round(fiado / total * 100) : 0;

  return (
    <>
      <div className="heading">
        <div><h1>Resumen del negocio</h1><p>Consulta fiados, pagos por confirmar y cobros registrados.</p></div>
        <span className="date-label"><CalendarDays size={18} aria-hidden="true" /> {dateLabel}</span>
      </div>
      <div className="overview">
        <section className="balance-card" aria-labelledby="balance-title">
          <div className="balance-label"><span className="balance-icon"><HandCoins size={21} /></span><h2 id="balance-title">Total pendiente</h2></div>
          <p className="total">{soles(total)}</p>
          <div className="balance-bar" role="img" aria-label={`Fiado ${percent} por ciento, por yapear ${100 - percent} por ciento`}>
            <span style={{ width: `${percent}%` }} />
          </div>
          <dl className="breakdown">
            <div><dt><span className="legend-square" /> Fiado</dt><dd>{soles(fiado)}</dd></div>
            <div><dt><span className="legend-square yape" /> Por yapear</dt><dd>{soles(yape)}</dd></div>
          </dl>
        </section>
        <div className="small-stats">
          <section className="panel stat"><span className="row-icon received"><Banknote size={21} /></span><div><h2>Cobros del día</h2><strong>{soles(collected)}</strong></div></section>
          <section className="panel stat"><span className="row-icon"><UsersRound size={21} /></span><div><h2>Clientes con deuda</h2><strong>{debtors} <small>de {clients.length}</small></strong></div></section>
        </div>
      </div>
      <section className="quick" aria-labelledby="quick-heading">
        <h2 id="quick-heading">Accesos rápidos</h2>
        <div className="quick-links">
          <Link href="/clientes"><UsersRound size={21} /> Consultar clientes</Link>
          <Link href="/movimientos/nuevo"><ClipboardList size={21} /> Registrar movimiento</Link>
          <Link href="/historial?categoria=yape&operacion=cargo"><Smartphone size={21} /> Revisar pendientes de Yape</Link>
        </div>
      </section>
      <section className="panel recent" aria-labelledby="recent-heading">
        <div className="section-head"><h2 id="recent-heading">Últimos movimientos</h2><Link href="/historial">Ver historial</Link></div>
        <MovementList items={movements.slice(0, 4)} clients={clients} />
      </section>
    </>
  );
}
