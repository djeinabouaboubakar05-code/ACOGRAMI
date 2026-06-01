"use client";

import { useState } from "react";
import { Send, Users } from "lucide-react";

const VILLAGES = [
  "Bamougoum", "Bayangam", "Baleng", "Bamendjou", "Bangou", "Batoufam",
  "Bandjoun", "Badenkop", "Baméka", "Batié", "Bapa", "Bangam",
  "Bandrefam", "Bafoussam", "Bahouan", "Baham"
];

export function AdhesionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simuler l'envoi de la demande
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    setTimeout(() => setIsSuccess(false), 5000);
    const form = e.target as HTMLFormElement;
    form.reset();
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 mt-12">
      <div className="flex items-center gap-4 mb-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-acogrami-green/10 text-acogrami-green">
          <Users className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Devenir membre</h2>
          <p className="text-zinc-500 dark:text-zinc-400">Remplissez le formulaire de demande d'adhésion</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Nom */}
          <div>
            <label htmlFor="nom" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Nom <span className="text-red-500">*</span></label>
            <input type="text" id="nom" required className="w-full rounded-lg border border-zinc-300 px-4 py-3 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800" />
          </div>
          
          {/* Prénom */}
          <div>
            <label htmlFor="prenom" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Prénom <span className="text-red-500">*</span></label>
            <input type="text" id="prenom" required className="w-full rounded-lg border border-zinc-300 px-4 py-3 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800" />
          </div>
          
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Email <span className="text-red-500">*</span></label>
            <input type="email" id="email" required className="w-full rounded-lg border border-zinc-300 px-4 py-3 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800" />
          </div>
          
          {/* Téléphone */}
          <div>
            <label htmlFor="telephone" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Téléphone <span className="text-red-500">*</span></label>
            <input type="tel" id="telephone" required className="w-full rounded-lg border border-zinc-300 px-4 py-3 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800" />
          </div>
        </div>

        {/* Village d'origine */}
        <div>
          <label htmlFor="village" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Village d'origine (Mifi) <span className="text-red-500">*</span></label>
          <select id="village" required className="w-full rounded-lg border border-zinc-300 px-4 py-3 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800">
            <option value="">Sélectionnez votre village</option>
            {VILLAGES.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Motivations (optionnel)</label>
          <textarea id="message" rows={4} className="w-full rounded-lg border border-zinc-300 px-4 py-3 focus:border-acogrami-green focus:outline-none dark:border-zinc-700 dark:bg-zinc-800" placeholder="Pourquoi souhaitez-vous rejoindre l'ACOGRAMI ?"></textarea>
        </div>

        {/* Bouton de soumission */}
        <button
          type="submit"
          disabled={isSubmitting || isSuccess}
          className={`group flex w-full items-center justify-center gap-2 rounded-lg py-4 font-bold text-white transition-all ${
            isSuccess ? "bg-green-600" : "bg-acogrami-green hover:bg-[#13382c] disabled:opacity-70"
          }`}
        >
          {isSubmitting ? "Envoi de la demande..." : isSuccess ? "Demande soumise avec succès !" : (
            <>Soumettre ma demande d'adhésion <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>
          )}
        </button>

        {isSuccess && (
          <div className="rounded-lg bg-green-50 p-4 border border-green-200 dark:bg-green-900/20 dark:border-green-800/30">
            <p className="text-center text-sm text-green-700 dark:text-green-400 font-medium">
              Votre demande a été enregistrée. Le responsable de votre village l'examinera et vous recevrez un email prochainement. 
              Vous pourrez suivre l'état de votre demande depuis votre espace.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
