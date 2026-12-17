"use client";
import Link from "next/link";
import { MovementList } from "@/components/movement-list";
import { balances, dateInLima, soles } from "@/lib/demo";
import { useLedger } from "@/lib/local-ledger";

export type Query = Record<string, string | string[] | undefined>;

export function History({ query }: { query: Query }) {
  const { clients, movements } = useLedger();
  const client = clients.find(({ id }) => id === query.cliente);
  const category = query.categoria === "fiado" || query.categoria === "yape" ? query.categoria : "";
  const operation = query.operacion === "cargo" || query.operacion === "pago" ? query.operacion : "";
  const date = typeof query.fecha === "string" && /^\d{4}-\d{2}-\d{2}$/.test(query.fecha) ? query.fecha : "";
  const results = movements.filter((item) =>
    (!client || item.clientId === client.id) && (!category || item.category === category)
    && (!operation || item.operation === operation) && (!date || dateInLima(item.date) === date),
  );
  const account = client ? balances(client.id, movements) : null;

  return (
    <>
      <div className="heading"><div><h1>{client ? `Historial de ${client.alias || client.name}` : "Historial"}</h1><p>{account ? `Saldo pendiente · ${soles(account.fiado + account.yape)}` : "Consulta las operaciones guardadas en este navegador."}</p></div></div>
      <section className="panel directory" aria-label="Movimientos filtrados">
        <form className="filters" action="/historial">
          <label>Cliente<select name="cliente" key={client?.id ?? ""} defaultValue={client?.id ?? ""}><option value="">Todos</option>{clients.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</select></label>
          <label>Categoría<select name="categoria" defaultValue={category}><option value="">Todas</option><option value="fiado">Fiado</option><option value="yape">Por yapear</option></select></label>
          <label>Operación<select name="operacion" defaultValue={operation}><option value="">Todas</option><option value="cargo">Cargo</option><option value="pago">Pago</option></select></label>
          <label>Fecha<input name="fecha" type="date" defaultValue={date} /></label>
          <div className="filter-actions"><button type="submit" className="button">Aplicar filtros</button><Link href="/historial">Limpiar</Link></div>
        </form>
        <p className="result-count">{results.length} {results.length === 1 ? "movimiento" : "movimientos"}</p>
        <MovementList items={results} clients={clients} />
      </section>
    </>
  );
}
