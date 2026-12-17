import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Mi Minimarket", template: "%s | Mi Minimarket" },
  description: "Control de fiados y pendientes de Yape para el minimarket.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-PE">
      <body>
        <Navigation />
        <div className="workspace">
          <header className="topbar"><span>Mi Minimarket</span><span className="demo-chip"><i className="demo-dot" /> Prueba local</span></header>
          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  );
}
