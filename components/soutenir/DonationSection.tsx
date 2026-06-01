import { Heart, FileText } from "lucide-react";

export function DonationSection() {
  return (
    <section className="rounded-2xl bg-white p-8 shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
      <div className="flex items-center gap-4 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-acogrami-accent/10 text-acogrami-accent">
          <Heart className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Faire un don</h2>
          <p className="text-zinc-500 dark:text-zinc-400">Ouvert à tous (membres et visiteurs)</p>
        </div>
      </div>
      
      <p className="text-zinc-600 dark:text-zinc-300 mb-6">
        Votre soutien financier est précieux. Il nous permet de financer nos projets de développement 
        dans les 16 villages du Grand Mifi et d'organiser nos événements culturels. 
        Tout don donne droit à un reçu téléchargeable.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[5000, 10000, 20000].map((amount) => (
          <button
            key={amount}
            className="rounded-xl border-2 border-acogrami-green/20 py-3 font-bold text-acogrami-green hover:border-acogrami-green hover:bg-acogrami-green/5 transition-colors dark:border-white/20 dark:text-white dark:hover:border-white dark:hover:bg-white/5"
          >
            {amount.toLocaleString("fr-FR")} FCFA
          </button>
        ))}
        <div className="sm:col-span-3">
          <input 
            type="number" 
            placeholder="Autre montant (FCFA)" 
            className="w-full rounded-xl border border-zinc-300 px-4 py-3 focus:border-acogrami-green focus:outline-none focus:ring-1 focus:ring-acogrami-green dark:border-zinc-700 dark:bg-zinc-800"
          />
        </div>
      </div>

      <button className="w-full rounded-xl bg-acogrami-accent py-4 font-bold text-white hover:bg-acogrami-earth transition-colors">
        Procéder au paiement sécurisé
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-zinc-500">
        <FileText className="h-4 w-4" />
        <span>Un reçu sera généré automatiquement après votre don.</span>
      </div>
    </section>
  );
}
