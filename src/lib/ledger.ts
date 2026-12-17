import { balances, type Client, type Movement } from "./demo.ts";

export type Ledger = { clients: readonly Client[]; movements: readonly Movement[] };
type EntryValues = Record<string, unknown>;

function input(values: EntryValues, key: string) {
  const value = values[key];
  return typeof value === "string" ? value.trim() : "";
}

export function makeClient(values: EntryValues, id: string): Client {
  const name = input(values, "name");
  const alias = input(values, "alias");
  const phone = input(values, "phone").replace(/[\s()-]/g, "").replace(/^(?:\+51|51)(?=9\d{8}$)/, "");

  if (name.length < 2 || name.length > 100 || alias.length > 50) {
    throw new Error("Ingresa un nombre de 2 a 100 caracteres y un alias de hasta 50.");
  }
  if (!/^9\d{8}$/.test(phone)) throw new Error("Ingresa un celular peruano válido de 9 dígitos.");

  return {
    id,
    name,
    alias,
    phone: "+51" + phone,
    consent: values.consent === "on",
    initials: name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join("").toLocaleUpperCase("es-PE"),
    tint: "mint",
  };
}

export function addMovement(ledger: Ledger, values: EntryValues, id: string, date: string): Ledger {
  if (ledger.movements.some((movement) => movement.id === id)) return ledger;

  const clientId = input(values, "clientId");
  const category = input(values, "category");
  const operation = input(values, "operation");
  const amount = input(values, "amount");
  const concept = input(values, "concept");

  if (!ledger.clients.some((client) => client.id === clientId)) throw new Error("Selecciona un cliente disponible.");
  if ((category !== "fiado" && category !== "yape") || (operation !== "cargo" && operation !== "pago")) {
    throw new Error("Selecciona una categoría y una operación.");
  }
  if (!/^\d{1,7}(?:[.,]\d{1,2})?$/.test(amount)) throw new Error("Ingresa un monto positivo con hasta dos decimales.");

  const [whole, decimal = ""] = amount.split(/[.,]/);
  const cents = Number(whole) * 100 + Number(decimal.padEnd(2, "0"));
  if (cents <= 0) throw new Error("Ingresa un monto mayor a cero.");
  if (concept.length > 200) throw new Error("La observación admite hasta 200 caracteres.");
  if (operation === "pago" && cents > balances(clientId, ledger.movements)[category]) {
    throw new Error("El pago supera el saldo pendiente de esta categoría.");
  }

  const movement: Movement = { id, clientId, category, operation, cents, date, concept };
  return { ...ledger, movements: [movement, ...ledger.movements] };
}
