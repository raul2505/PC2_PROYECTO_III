"use client";

import { ClipboardList, History, House, Store, UsersRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", title: "Inicio", Icon: House },
  { href: "/clientes", title: "Clientes", Icon: UsersRound },
  { href: "/movimientos", title: "Movimientos", Icon: ClipboardList },
  { href: "/historial", title: "Historial", Icon: History },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <aside className="side">
      <Link className="brand" href="/"><span className="brand-icon"><Store size={23} /></span><span>Mi Minimarket</span></Link>
      <nav className="navigation" aria-label="Navegación principal">
        {links.map(({ href, title, Icon }) => (
          <Link className="nav-link" href={href} aria-current={pathname === href ? "page" : undefined} key={href}>
            <Icon size={22} aria-hidden="true" /><span>{title}</span>
          </Link>
        ))}
      </nav>
      <div className="side-footer"><span className="demo-dot" /> Datos en este navegador</div>
    </aside>
  );
}
