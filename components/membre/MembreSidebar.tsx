"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  CreditCard, 
  MessageSquare, 
  Settings, 
  LogOut,
  User,
  CheckCircle
} from "lucide-react";

const MENU_ITEMS = [
  { href: "/membre", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/membre/cotisations", label: "Mes Cotisations", icon: CreditCard },
  { href: "/membre/messagerie", label: "Messagerie", icon: MessageSquare },
  { href: "/membre/parametres", label: "Profil & Paramètres", icon: Settings },
];

export function MembreSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 shrink-0 min-h-[calc(100vh-64px)] flex flex-col">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-acogrami-green/10 flex items-center justify-center text-acogrami-green">
            <User className="h-6 w-6" />
          </div>
          <div>
            <p className="font-bold text-zinc-900 dark:text-white">Jean Dupont</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
              <CheckCircle className="h-3 w-3 text-green-500" />
              Membre actif
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? "bg-acogrami-green text-white" 
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors">
          <LogOut className="h-5 w-5" />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
