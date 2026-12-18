import assert from "node:assert/strict";
import test from "node:test";
import { balances, clients, dateInLima, movements, soles } from "../src/lib/demo.ts";

test("el registro inicial está vacío y los saldos son cero", () => {
  assert.deepEqual(clients, []);
  assert.deepEqual(movements, []);
  assert.deepEqual(balances(), { fiado: 0, yape: 0 });
});

test("el día contable usa la zona de Lima y los saldos se muestran en soles", () => {
  assert.equal(dateInLima("2026-12-16T03:00:00Z"), "2026-12-15");
  assert.match(soles(2450), /S\/\s*24[.,]50/);
});


test("registra un cliente con teléfono peruano normalizado y consentimiento", async () => {
  const { makeClient } = await import("../src/lib/ledger.ts");
  const client = makeClient({ name: "Cliente Prueba", alias: "Prueba", phone: "+51 900-000-001", consent: "on" }, "id");
  assert.equal(client.phone, "+51900000001");
  assert.equal(client.consent, true);
  assert.throws(() => makeClient({ name: "Cliente Prueba", phone: "123" }, "id"), /celular/);
});

test("registra una deuda y un pago parcial sin duplicar, sobrepagar ni mezclar categorías", async () => {
  const { addMovement, makeClient } = await import("../src/lib/ledger.ts");
  const client = makeClient({ name: "Cliente Prueba", phone: "900000001" }, "test-client");
  const base = { clients: [client], movements: [] };
  const entry = { clientId: client.id, category: "fiado", operation: "cargo", amount: "12,50" };
  const date = "2026-12-16T16:00:00Z";
  const billed = addMovement(base, entry, "one", date);
  assert.equal(addMovement(billed, entry, "one", date), billed);
  assert.throws(() => addMovement(billed, { ...entry, amount: "1.001" }, "two", date), /decimales/);
  assert.throws(() => addMovement(billed, { ...entry, operation: "pago", amount: "13" }, "two", date), /supera/);
  assert.throws(() => addMovement(billed, { ...entry, category: "yape", operation: "pago", amount: "1" }, "two", date), /supera/);
  const paid = addMovement(billed, { ...entry, operation: "pago", amount: "4.25" }, "two", date);
  assert.deepEqual(balances(entry.clientId, paid.movements), { fiado: 825, yape: 0 });
  const settled = addMovement(paid, { ...entry, operation: "pago", amount: "8.25" }, "three", date);
  assert.deepEqual(balances(entry.clientId, settled.movements), { fiado: 0, yape: 0 });
});
