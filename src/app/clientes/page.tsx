import type { Metadata } from "next";
import Link from "next/link";
import { ClientDirectory } from "@/components/client-directory";

export const metadata: Metadata = { title: "Clientes" };

export default function ClientsPage() {
  return <><div className="heading"><div><h1>Clientes</h1><p>Consulta el saldo y el historial de cada cliente.</p></div><Link className="button" href="/clientes/nuevo">Registrar cliente</Link></div><ClientDirectory /></>;
}
