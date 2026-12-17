import type { Metadata } from "next";
import Link from "next/link";
import { NewMovementForm } from "@/components/record-forms";

export const metadata: Metadata = { title: "Registrar movimiento" };

export default async function NewMovementPage({ searchParams }: {
  searchParams: Promise<{ cliente?: string | string[] }>;
}) {
  const { cliente } = await searchParams;
  return (
    <>
      <Link className="text-link" href="/movimientos">Volver a movimientos</Link>
      <div className="heading form-heading"><h1>Registrar movimiento</h1></div>
      <NewMovementForm initialClient={typeof cliente === "string" ? cliente : ""} />
    </>
  );
}
