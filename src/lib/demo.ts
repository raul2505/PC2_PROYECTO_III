export type Client = { id: string; name: string; alias: string; initials: string; tint: string; phone?: string; consent?: boolean };

export const clients: readonly Client[] = [
  { id: "CLI-001", name: "Mariela Campos", alias: "Mari", initials: "MC", tint: "mint" },
  { id: "CLI-002", name: "Jorge Salazar", alias: "Jorge", initials: "JS", tint: "sand" },
  { id: "CLI-003", name: "Rosa Huamán", alias: "Rosita", initials: "RH", tint: "lilac" },
  { id: "CLI-004", name: "Diego Morales", alias: "Diego", initials: "DM", tint: "sky" },
  { id: "CLI-005", name: "Lucía Paredes", alias: "Lu", initials: "LP", tint: "rose" },
];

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

export const sampleDay = "2026-12-16";
export const movements: readonly Movement[] = [
  { id: "M010", clientId: "CLI-001", category: "fiado", operation: "pago", cents: 2000, date: "2026-12-16T16:40:00Z", concept: "Abono de fiado" },
  { id: "M009", clientId: "CLI-002", category: "yape", operation: "cargo", cents: 2450, date: "2026-12-16T15:15:00Z", concept: "Compra de abarrotes" },
  { id: "M008", clientId: "CLI-003", category: "fiado", operation: "cargo", cents: 1820, date: "2026-12-16T14:10:00Z", concept: "Compra de la mañana" },
  { id: "M007", clientId: "CLI-004", category: "yape", operation: "pago", cents: 1500, date: "2026-12-16T13:25:00Z", concept: "Pago confirmado" },
  { id: "M006", clientId: "CLI-005", category: "fiado", operation: "pago", cents: 1200, date: "2026-12-15T22:30:00Z", concept: "Cancelación de saldo" },
  { id: "M005", clientId: "CLI-001", category: "fiado", operation: "cargo", cents: 8070, date: "2026-12-15T16:00:00Z", concept: "Compra semanal" },
  { id: "M004", clientId: "CLI-002", category: "yape", operation: "cargo", cents: 3870, date: "2026-12-14T20:00:00Z", concept: "Productos de despensa" },
  { id: "M003", clientId: "CLI-003", category: "fiado", operation: "cargo", cents: 5370, date: "2026-12-14T15:00:00Z", concept: "Compra familiar" },
  { id: "M002", clientId: "CLI-004", category: "yape", operation: "cargo", cents: 3140, date: "2026-12-13T21:00:00Z", concept: "Compra de bebidas" },
  { id: "M001", clientId: "CLI-005", category: "fiado", operation: "cargo", cents: 1200, date: "2026-12-13T15:00:00Z", concept: "Compra de pan y leche" },
];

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
