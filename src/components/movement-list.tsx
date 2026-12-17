import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { formatDate, movementLabel, soles, type Client, type Movement } from "@/lib/demo";

export function MovementList({ items, clients }: { items: readonly Movement[]; clients: readonly Client[] }) {
  if (!items.length) return <p className="empty" role="status">No hay movimientos con estos filtros.</p>;

  return (
    <ul className="movement-list">
      {items.map((movement) => {
        const isPayment = movement.operation === "pago";
        return (
          <li className="movement-row" key={movement.id}>
            <span className={isPayment ? "row-icon received" : "row-icon"} aria-hidden="true">
              {isPayment ? <ArrowDownLeft size={19} /> : <ArrowUpRight size={19} />}
            </span>
            <div className="row-name">
              <strong>{clients.find(({ id }) => id === movement.clientId)?.name}</strong>
              <span>{movementLabel(movement)}{movement.concept ? " · " + movement.concept : ""}</span>
            </div>
            <div className="row-value">
              <strong className={isPayment ? "paid" : ""}>{isPayment ? "−" : "+"}{soles(movement.cents)}</strong>
              <time dateTime={movement.date}>{formatDate(movement.date)}</time>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
