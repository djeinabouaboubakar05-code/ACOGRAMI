import type { Metadata } from "next";
import { Users, CreditCard, CheckCircle2, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Tableau de bord | Espace Responsable" };

export default function ResponsableDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Tableau de bord</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Bienvenue, vous gérez le village de <span className="font-semibold text-acogrami-green">Bamougoum</span>.
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Membres actifs", value: "34", icon: Users, color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20" },
          { label: "Cotisations à jour", value: "28", icon: CheckCircle2, color: "text-green-600 bg-green-50 dark:bg-green-900/20" },
          { label: "Cotisations impayées", value: "6", icon: CreditCard, color: "text-red-600 bg-red-50 dark:bg-red-900/20" },
          { label: "Demandes en attente", value: "3", icon: Clock, color: "text-orange-600 bg-orange-50 dark:bg-orange-900/20" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}><Icon className="h-5 w-5" /></div>
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</p>
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Demandes d'adhésion récentes */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h2 className="font-bold text-zinc-900 dark:text-white">Demandes d'adhésion récentes</h2>
          <a href="/responsable/adhesions" className="text-sm text-acogrami-green hover:underline font-medium">Voir tout →</a>
        </div>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {[
            { nom: "Marie Tchouasso", date: "20/05/2026" },
            { nom: "Paul Nkongue", date: "18/05/2026" },
            { nom: "Claire Fotso", date: "15/05/2026" },
          ].map((req) => (
            <div key={req.nom} className="flex items-center justify-between p-5 gap-4">
              <div>
                <p className="font-semibold text-zinc-900 dark:text-white">{req.nom}</p>
                <p className="text-xs text-zinc-500 mt-0.5">Soumise le {req.date}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-acogrami-green text-white text-xs rounded-lg font-medium hover:bg-[#13382c] transition-colors">Valider</button>
                <button className="px-3 py-1.5 border border-red-300 text-red-600 text-xs rounded-lg font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">Rejeter</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
