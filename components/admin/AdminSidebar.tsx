"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, MapPin, Calendar, FolderOpen, LogOut, ShieldCheck } from "lucide-react";

const MENU_ITEMS = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/utilisateurs", label: "Utilisateurs", icon: Users },
  { href: "/admin/villages", label: "Villages", icon: MapPin },
  { href: "/admin/evenements", label: "Événements", icon: Calendar },
  { href: "/admin/projets", label: "Projets soumis", icon: FolderOpen },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-full md:w-64 bg-zinc-900 shrink-0 min-h-[calc(100vh-64px)] flex flex-col">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2 mb-1">
          <ShieldCheck className="h-5 w-5 text-acogrami-accent" />
          <p className="font-bold text-white">Administration</p>
        </div>
        <p className="text-xs text-zinc-400">Accès total ACOGRAMI</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-acogrami-green text-white" : "text-zinc-400 hover:bg-white/10 hover:text-white"}`}>
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-900/20 transition-colors">
          <LogOut className="h-5 w-5" />Déconnexion
        </button>
      </div>
    </aside>
  );
}
