import { BUREAU_MOCK } from "@/lib/data/bureau";
import { Phone, Mail } from "lucide-react";

export function BureauSection() {
  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <span className="text-sm font-bold tracking-widest text-[#D97736] uppercase mb-2 block">
          L&apos;ÉQUIPE
        </span>
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Le bureau
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-zinc-600 dark:text-zinc-400">
          L&apos;équipe dirigeante qui œuvre chaque jour pour le rayonnement de
          l&apos;ACOGRAMI.
        </p>
      </div>

      {/* Grille des membres du bureau */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {BUREAU_MOCK.map((membre, idx) => (
          <div
            key={membre.id}
            className="flex flex-col items-center text-center group"
          >
            {/* Photo circulaire */}
            <div
              className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-white shadow-lg mb-4 group-hover:scale-105 transition-transform"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop&sig=${idx}')`,
              }}
            />
            {/* Nom */}
            <h3 className="font-bold text-zinc-900 dark:text-white text-sm leading-tight mb-1">
              {membre.nom}
            </h3>
            {/* Rôle */}
            <p className="text-xs font-semibold text-[#D97736] mb-3">
              {membre.fonction}
            </p>
            {/* Contacts optionnels */}
            {membre.telephone && membre.telephone !== "—" && (
              <a
                href={`tel:${membre.telephone}`}
                className="flex items-center gap-1 text-xs text-zinc-500 hover:text-acogrami-green dark:text-zinc-400"
              >
                <Phone className="h-3 w-3" />
                {membre.telephone}
              </a>
            )}
            {membre.email && membre.email !== "—" && (
              <a
                href={`mailto:${membre.email}`}
                className="flex items-center gap-1 text-xs text-zinc-500 hover:text-acogrami-green dark:text-zinc-400 mt-1 break-all"
              >
                <Mail className="h-3 w-3" />
                {membre.email}
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Lien "Voir tout le bureau" */}
      <div className="text-center mt-10">
        <a
          href="#"
          className="text-sm font-bold text-[#D97736] hover:text-[#b86129] transition-colors"
        >
          Voir tout le bureau →
        </a>
      </div>
    </section>
  );
}
