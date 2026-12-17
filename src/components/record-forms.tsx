"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { balances, soles, type Category } from "@/lib/demo";
import { addMovement, makeClient } from "@/lib/ledger";
import { saveLedger, useLedger } from "@/lib/local-ledger";

export function NewClientForm() {
  const attempt = useRef<string | null>(null);
  const running = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<{ id: string; name: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (running.current) return;
    running.current = true;
    setPending(true);
    setError("");
    const form = event.currentTarget;

    try {
      const values = Object.fromEntries(new FormData(form));
      const id = attempt.current ??= crypto.randomUUID();
      const client = makeClient(values, id);
      await saveLedger((ledger) => ledger.clients.some((item) => item.id === id)
        ? ledger
        : { ...ledger, clients: [...ledger.clients, client] });
      setSaved({ id, name: client.name });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudo guardar el cliente.");
    } finally {
      setPending(false);
      running.current = false;
    }
  }

  if (saved) return (
    <section className="panel entry-panel">
      <p role="status">Cliente registrado: <strong>{saved.name}</strong></p>
      <div className="entry-actions">
        <Link className="button" href={`/movimientos/nuevo?cliente=${saved.id}`}>Registrar movimiento</Link>
        <Link className="text-link" href="/clientes">Ver clientes</Link>
      </div>
    </section>
  );

  return (
    <form className="panel entry-panel entry-form" onSubmit={submit}>
      <label>Nombre completo<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
      <label>Alias <span className="optional">(opcional)</span><input name="alias" maxLength={50} /></label>
      <label>Celular<input name="phone" type="tel" autoComplete="tel" maxLength={22} placeholder="Ej. 9 dígitos" required /></label>
      <label className="entry-check"><input name="consent" type="checkbox" /> El cliente acepta recibir notificaciones.</label>
      {error && <p role="alert" className="entry-error">{error}</p>}
      <button className="button" type="submit" disabled={pending}>{pending ? "Guardando…" : "Guardar cliente"}</button>
    </form>
  );
}

export function NewMovementForm({ initialClient }: { initialClient: string }) {
  const ledger = useLedger();
  const firstId = useRef<string | null>(null);
  const running = useRef(false);
  const [clientId, setClientId] = useState(initialClient);
  const [category, setCategory] = useState<Category>("fiado");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [savedClient, setSavedClient] = useState("");
  const client = ledger.clients.find((item) => item.id === clientId);
  const balance = client ? balances(client.id, ledger.movements)[category] : null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (running.current) return;
    running.current = true;
    setPending(true);
    setError("");
    setSavedClient("");
    const form = event.currentTarget;

    try {
      const values = Object.fromEntries(new FormData(form));
      const id = firstId.current ??= crypto.randomUUID();
      const date = new Date().toISOString();
      await saveLedger((current) => addMovement(current, values, id, date));
      setSavedClient(String(values.clientId));
      firstId.current = null;
      const amount = form.elements.namedItem("amount");
      const concept = form.elements.namedItem("concept");
      if (amount instanceof HTMLInputElement) amount.value = "";
      if (concept instanceof HTMLTextAreaElement) concept.value = "";
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No se pudo registrar el movimiento.");
    } finally {
      setPending(false);
      running.current = false;
    }
  }

  return (
    <form className="panel entry-panel entry-form" onSubmit={submit}>
      <label>Cliente<select name="clientId" value={clientId} onChange={(event) => setClientId(event.target.value)} required>
        <option value="">Selecciona un cliente</option>
        {ledger.clients.map((item) => <option key={item.id} value={item.id}>{item.name}{item.alias ? ` · ${item.alias}` : ""}</option>)}
      </select></label>
      <Link className="text-link" href="/clientes/nuevo">Registrar un cliente</Link>
      <label>Categoría<select name="category" value={category} onChange={(event) => setCategory(event.target.value as Category)}>
        <option value="fiado">Fiado</option><option value="yape">Por yapear</option>
      </select></label>
      <label>Operación<select name="operation" defaultValue="cargo">
        <option value="cargo">Anotar pendiente</option><option value="pago">Registrar pago confirmado</option>
      </select></label>
      {balance !== null && <p role="status" className="balance-hint">Saldo pendiente en esta categoría: <strong>{soles(balance)}</strong></p>}
      <label>Monto en soles<input name="amount" inputMode="decimal" placeholder="0.00" maxLength={10} required /></label>
      <label>Observación <span className="optional">(opcional)</span><textarea name="concept" maxLength={200} rows={3} /></label>
      {error && <p role="alert" className="entry-error">{error}</p>}
      {savedClient && <p role="status" className="entry-success">Movimiento registrado. <Link className="text-link" href={`/historial?cliente=${savedClient}`}>Ver historial</Link></p>}
      <button className="button" type="submit" disabled={pending}>{pending ? "Guardando…" : "Guardar movimiento"}</button>
    </form>
  );
}
