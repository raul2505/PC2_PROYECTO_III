import { History, type Query } from "@/components/history";

export const metadata = { title: "Historial" };

export default async function HistoryPage({ searchParams }: { searchParams: Promise<Query> }) {
  return <History query={await searchParams} />;
}
