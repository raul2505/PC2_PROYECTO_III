"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { balances, soles } from "@/lib/demo";
import { useLedger } from "@/lib/local-ledger";

function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function ClientDirectory() {
  const { clients, movements } = useLedger();
  const [query, setQuery] = useState("");
  const search = normalize(query.trim());
  const found = clients.filter((client) => normalize(`${client.name} ${client.alias} ${client.id} ${client.phone ?? ""}`).includes(search));

  return (
    <section className="panel directory" aria-label="Directorio">
      <label className="field-label" htmlFor="client-query">Buscar cliente</label>
      <div className="search-field"><Search size={20} aria-hidden="true" /><input id="client-query" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre, alias o celular" type="search" /></div>
      <p className="result-count" role="status">{found.length} {found.length === 1 ? "cliente" : "clientes"}</p>
      {found.length === 0 && <p className="empty">No encontramos clientes con esa búsqueda.</p>}
      <ul className="movement-list">
        {found.map((client) => {
          const account = balances(client.id, movements);
          return (
            <li className="movement-row" key={client.id}>
              <span className={`avatar ${client.tint}`} aria-hidden="true">{client.initials}</span>
              <div className="row-name"><Link href={`/historial?cliente=${client.id}`}>{client.name}</Link><span>{[client.alias, client.phone].filter(Boolean).join(" · ")}</span><Link className="client-movement" href={`/movimientos/nuevo?cliente=${client.id}`}>Registrar movimiento</Link></div>
              <div className="row-value"><strong>{soles(account.fiado + account.yape)}</strong><span>Saldo pendiente</span></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
