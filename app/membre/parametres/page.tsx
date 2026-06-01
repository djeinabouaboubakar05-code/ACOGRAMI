import type { Metadata } from "next";
import { User, Lock } from "lucide-react";

export const metadata: Metadata = { title: "Profil & Paramètres | Espace Membre" };

export default function ParametresPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Profil & Paramètres</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">Modifiez vos informations personnelles.</p>
      </div>

      {/* Infos personnelles */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-5">
        <h2 className="text-lg font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
          <User className="h-5 w-5 text-acogrami-green" />
          Informations personnelles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[["Nom", "Dupont"], ["Prénom", "Jean"], ["Email", "jean.dupont@email.com"], ["Téléphone", "+237 6XX XXX XXX"]].map(([label, value]) => (
            <div key={label}>
              <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</label>
              <input type="text" defaultValue={value} className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-white" />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Village d'origine</label>
            <input type="text" defaultValue="Bamougoum" readOnly className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 cursor-not-allowed" />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Biographie</label>
            <textarea rows={3} className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 resize-none focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800" placeholder="Parlez-vous en quelques mots..." />
          </div>
        </div>
        <button className="bg-acogrami-green text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#13382c] transition-colors">
          Enregistrer les modifications
        </button>
      </div>

      {/* Mot de passe */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <h2 className="text-lg font-bold flex items-center gap-2 text-zinc-900 dark:text-white">
          <Lock className="h-5 w-5 text-acogrami-accent" />
          Changer de mot de passe
        </h2>
        {["Mot de passe actuel", "Nouveau mot de passe", "Confirmer le nouveau mot de passe"].map((label) => (
          <div key={label}>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</label>
            <input type="password" className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800" />
          </div>
        ))}
        <button className="bg-acogrami-accent text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-acogrami-earth transition-colors">
          Mettre à jour le mot de passe
        </button>
      </div>
    </div>
  );
}
