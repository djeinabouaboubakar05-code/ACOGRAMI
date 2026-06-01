import type { Metadata } from "next";
import { CheckCircle2, Clock, AlertCircle, Download } from "lucide-react";

export const metadata: Metadata = { title: "Mes Cotisations | Espace Membre" };

const HISTORIQUE = [
  { annee: "2026", montant: "5 000 FCFA", statut: "PAYE", date: "10/01/2026", ref: "COT-2026-001" },
  { annee: "2025", montant: "5 000 FCFA", statut: "PAYE", date: "05/02/2025", ref: "COT-2025-001" },
  { annee: "2024", montant: "5 000 FCFA", statut: "EN_RETARD", date: "—", ref: "—" },
];

const STATUT_CONFIG = {
  PAYE: { label: "Payée", icon: CheckCircle2, color: "text-green-600 bg-green-50 dark:bg-green-900/20" },
  EN_RETARD: { label: "En retard", icon: AlertCircle, color: "text-red-600 bg-red-50 dark:bg-red-900/20" },
  IMPAYE: { label: "Impayée", icon: Clock, color: "text-orange-600 bg-orange-50 dark:bg-orange-900/20" },
};

export default function CotisationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Mes Cotisations</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Gérez vos cotisations annuelles et consultez votre historique.
        </p>
      </div>

      {/* Statut actuel */}
      <div className="bg-acogrami-green text-white p-6 rounded-2xl flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm text-white/70">Statut de votre cotisation 2026</p>
          <p className="text-2xl font-bold mt-1 flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-green-300" />
            À jour
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-white/70">Prochaine échéance</p>
          <p className="text-xl font-bold mt-1">Janvier 2027</p>
        </div>
      </div>

      {/* Payer maintenant */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <h2 className="text-lg font-bold mb-4 text-zinc-900 dark:text-white">Payer ma cotisation</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          {["5 000 FCFA", "10 000 FCFA", "Autre"].map((m) => (
            <button key={m} className="border-2 border-acogrami-green/20 rounded-xl py-3 font-bold text-acogrami-green hover:border-acogrami-green hover:bg-acogrami-green/5 transition-colors text-sm dark:border-white/20 dark:text-white">
              {m}
            </button>
          ))}
        </div>
        <button className="w-full bg-acogrami-accent hover:bg-acogrami-earth text-white font-bold py-3.5 rounded-xl transition-colors">
          Procéder au paiement (Mobile Money / Orange Money)
        </button>
      </div>

      {/* Historique */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">Historique des paiements</h2>
        </div>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {HISTORIQUE.map((item) => {
            const config = STATUT_CONFIG[item.statut as keyof typeof STATUT_CONFIG];
            const Icon = config.icon;
            return (
              <div key={item.ref} className="flex items-center justify-between p-5 gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${config.color}`}>
                    <Icon className="h-3.5 w-3.5" />
                    {config.label}
                  </span>
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">Cotisation {item.annee}</p>
                    <p className="text-sm text-zinc-500">{item.date} — Réf : {item.ref}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-bold text-zinc-900 dark:text-white">{item.montant}</p>
                  {item.statut === "PAYE" && (
                    <button className="flex items-center gap-1.5 text-xs text-acogrami-green hover:underline">
                      <Download className="h-3.5 w-3.5" />
                      Reçu
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
