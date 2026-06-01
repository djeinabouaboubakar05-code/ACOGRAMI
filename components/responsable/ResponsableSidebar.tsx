"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, CreditCard, Newspaper, LogOut, MapPin } from "lucide-react";

const MENU_ITEMS = [
  { href: "/responsable", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/responsable/adhesions", label: "Demandes d'adhésion", icon: Users },
  { href: "/responsable/membres", label: "Membres du village", icon: MapPin },
  { href: "/responsable/cotisations", label: "Cotisations", icon: CreditCard },
  { href: "/responsable/publications", label: "Publier une actualité", icon: Newspaper },
];

export function ResponsableSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-full md:w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 shrink-0 min-h-[calc(100vh-64px)] flex flex-col">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-widest text-acogrami-accent mb-1">Espace</p>
        <p className="font-bold text-zinc-900 dark:text-white text-lg">Responsable Village</p>
        <div className="mt-2 inline-flex items-center gap-1.5 bg-acogrami-green/10 text-acogrami-green rounded-full px-3 py-1 text-sm font-medium">
          <MapPin className="h-3.5 w-3.5" />
          Bamougoum
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-acogrami-green text-white" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"}`}>
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors">
          <LogOut className="h-5 w-5" />Déconnexion
        </button>
      </div>
    </aside>
  );
}
