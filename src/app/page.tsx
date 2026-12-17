import { Dashboard } from "@/components/dashboard";
import { dateInLima } from "@/lib/demo";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return <Dashboard today={dateInLima(new Date().toISOString())} />;
}
