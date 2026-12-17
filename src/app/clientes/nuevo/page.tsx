import type { Metadata } from "next";
import Link from "next/link";
import { NewClientForm } from "@/components/record-forms";

export const metadata: Metadata = { title: "Registrar cliente" };

export default function NewClientPage() {
  return (
    <>
      <Link className="text-link" href="/clientes">Volver a clientes</Link>
      <div className="heading form-heading"><h1>Registrar cliente</h1></div>
      <NewClientForm />
    </>
  );
}
