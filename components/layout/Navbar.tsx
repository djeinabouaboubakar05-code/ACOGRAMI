"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Globe } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/apropos", label: "À propos" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact", label: "Contact" },
  { href: "/soutenir", label: "Soutenir" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top bar (Vert foncé) */}
      <div className="bg-acogrami-green text-white py-2 text-center text-xs font-medium">
        Rejoignez, prenons notre destin en main !{" "}
        <Link href="/soutenir" className="ml-2 text-acogrami-accent hover:underline font-bold">
          Devenir membre
        </Link>
      </div>

      {/* Navbar principale */}
      <header className="sticky top-0 z-50 border-b border-acogrami-green/10 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-acogrami-footer/95 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            {/* Remplacer par l'image du logo plus tard */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-acogrami-accent bg-acogrami-light text-acogrami-green dark:bg-zinc-800">
              <span className="font-bold text-lg">AC</span>
            </div>
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-wide text-acogrami-green dark:text-white">
                ACOGRAMI
              </span>
              <span className="hidden text-xs text-zinc-500 dark:text-zinc-400 sm:block">
                Association Communauté Grand Mifi
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors ${
                    active
                      ? "text-acogrami-green dark:text-white border-b-2 border-acogrami-green dark:border-white pb-1"
                      : "text-zinc-600 hover:text-acogrami-green dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions Droite */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            
            <div className="flex items-center gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-300 cursor-pointer hover:text-acogrami-green">
              <Globe className="h-4 w-4" />
              <span>FR</span>
            </div>
            
            <button className="text-zinc-600 hover:text-acogrami-green dark:text-zinc-300 dark:hover:text-white transition-colors">
              <Search className="h-5 w-5" />
            </button>

            <Link
              href="/soutenir"
              className="rounded bg-[#D97736] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b86129]"
            >
              Devenir membre
            </Link>
            
            <Link
              href="/membre"
              className="rounded bg-acogrami-footer px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-opacity-90 flex items-center gap-2"
            >
              Espace Membre
            </Link>
          </div>

          {/* Menu Mobile Button */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-acogrami-green lg:hidden dark:text-white"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {open && (
          <nav className="border-t border-acogrami-green/10 bg-white px-4 py-4 lg:hidden dark:border-white/10 dark:bg-acogrami-footer flex flex-col gap-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-base font-semibold text-zinc-800 dark:text-zinc-100"
              >
                {link.label}
              </Link>
            ))}
            
            <div className="flex items-center gap-4 py-2 border-t border-acogrami-green/10 dark:border-white/10">
              <ThemeToggle />
              <div className="flex items-center gap-1 text-sm font-medium">
                <Globe className="h-4 w-4" /> FR
              </div>
            </div>

            <Link
              href="/soutenir"
              onClick={() => setOpen(false)}
              className="block rounded bg-[#D97736] px-4 py-3 text-center text-sm font-bold text-white"
            >
              Devenir membre
            </Link>
            <Link
              href="/membre"
              onClick={() => setOpen(false)}
              className="block rounded bg-acogrami-footer px-4 py-3 text-center text-sm font-bold text-white"
            >
              Espace Membre
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
