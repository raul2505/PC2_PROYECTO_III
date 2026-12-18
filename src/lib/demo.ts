export type Client = { id: string; name: string; alias: string; initials: string; tint: string; phone?: string; consent?: boolean };

export const clients: readonly Client[] = [];

export type Category = "fiado" | "yape";
export type Operation = "cargo" | "pago";

export type Movement = {
  id: string;
  clientId: Client["id"];
  category: Category;
  operation: Operation;
  cents: number;
  date: string;
  concept: string;
};

export const movements: readonly Movement[] = [];

export function balances(clientId?: Client["id"], items: readonly Movement[] = movements) {
  return items.reduce((amounts, movement) => {
    if (!clientId || movement.clientId === clientId) {
      amounts[movement.category] += movement.operation === "cargo" ? movement.cents : -movement.cents;
    }
    return amounts;
  }, { fiado: 0, yape: 0 });
}

const money = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" });
const timestamp = new Intl.DateTimeFormat("es-PE", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Lima" });
const localDay = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "America/Lima" });

export function soles(cents: number) { return money.format(cents / 100); }
export function formatDate(date: string) { return timestamp.format(new Date(date)); }
export function dateInLima(date: string) { return localDay.format(new Date(date)); }

export function movementLabel(movement: Movement) {
  if (movement.category === "fiado") return movement.operation === "cargo" ? "Fiado" : "Pago de fiado";
  return movement.operation === "cargo" ? "Por yapear" : "Pago de pendiente de Yape";
}
