import type { Metadata } from "next";
import { CreditCard, Bell, Calendar } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Espace Membre",
  description: "Tableau de bord de votre espace membre ACOGRAMI",
};

export default function MembreDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Bienvenue, Jean !</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Voici un résumé de votre activité au sein de l'ACOGRAMI.
        </p>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl dark:bg-green-900/20 dark:text-green-400">
            <CreditCard className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Statut Cotisation</p>
            <p className="text-lg font-bold text-zinc-900 dark:text-white mt-1">À jour</p>
            <Link href="/membre/cotisations" className="text-xs text-acogrami-green hover:underline mt-2 inline-block">Voir l'historique</Link>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl dark:bg-blue-900/20 dark:text-blue-400">
            <Bell className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Messages</p>
            <p className="text-lg font-bold text-zinc-900 dark:text-white mt-1">2 non lus</p>
            <Link href="/membre/messagerie" className="text-xs text-blue-600 hover:underline mt-2 inline-block">Ouvrir la messagerie</Link>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl dark:bg-orange-900/20 dark:text-orange-400">
            <Calendar className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Prochain événement</p>
            <p className="text-lg font-bold text-zinc-900 dark:text-white mt-1">15 Mars</p>
            <Link href="/actualites" className="text-xs text-orange-600 hover:underline mt-2 inline-block">Journée culturelle</Link>
          </div>
        </div>
      </div>

      {/* Demande d'adhésion en cours */}
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <h2 className="text-xl font-bold mb-4 text-zinc-900 dark:text-white">Suivi de votre demande d'adhésion</h2>
        <div className="flex items-center gap-4">
          <div className="h-3 flex-1 bg-zinc-100 rounded-full overflow-hidden dark:bg-zinc-800">
            <div className="h-full bg-acogrami-green w-full rounded-full"></div>
          </div>
          <span className="text-sm font-bold text-acogrami-green">Acceptée</span>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-4">
          Votre demande a été validée par le responsable du village Bamougoum. Vous avez désormais accès à toutes les fonctionnalités membres.
        </p>
      </div>
    </div>
  );
}
