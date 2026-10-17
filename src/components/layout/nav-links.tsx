"use client";

import { usePathname } from "next/navigation";
import { NavList, navItems } from "./nav-list";

export function NavLinks() {
  const pathname = usePathname();
  const active = navItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
  return <NavList activeHref={active?.href} />;
}

export function CurrentPath() {
  return <span className="font-mono break-all text-ink">{usePathname()}</span>;
}
