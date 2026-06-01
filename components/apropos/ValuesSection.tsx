"use client";

import { useState } from "react";
import { VALEURS } from "@/lib/data/valeurs";
import { ValuesModal } from "./ValuesModal";
import { Heart, Music, HandshakeIcon, Users } from "lucide-react";

// Icônes associées à chaque valeur (dans l'ordre)
const ICONS = [Heart, Music, HandshakeIcon, Users];

export function ValuesSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-16 border-b border-zinc-200 dark:border-zinc-800">
      <div className="text-center mb-12">
        <span className="text-sm font-bold tracking-widest text-[#D97736] uppercase mb-2 block">
          CE QUI NOUS GUIDE
        </span>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Nos valeurs
        </h2>
      </div>

      {/* Grille des valeurs : 4 icônes horizontales */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
        {VALEURS.map((valeur, idx) => {
          const Icon = ICONS[idx] ?? Heart;
          return (
            <div
              key={valeur.titre}
              className="flex flex-col items-center text-center gap-4 group"
            >
              {/* Icône dans un cercle vert */}
              <div className="w-16 h-16 rounded-full bg-acogrami-green flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-lg text-zinc-900 dark:text-white">
                {valeur.titre}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {valeur.resume}
              </p>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="rounded bg-[#D97736] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#b86129]"
        >
          En savoir plus
        </button>
      </div>

      <ValuesModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
