"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Fonction de soumission factice (en attendant l'API)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const body = {
      nom: formData.get("nom") as string,
      email: formData.get("email") as string,
      message: `[${formData.get("sujet")}] ${formData.get("message")}`,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        setIsSuccess(true);
        form.reset();
        setTimeout(() => setIsSuccess(false), 4000);
      } else {
        alert("Erreur lors de l'envoi. Réessayez.");
      }
    } catch {
      alert("Problème de connexion. Réessayez.");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
        Envoyez-nous un message
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Champ Nom */}
          <div>
            <label htmlFor="nom" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Nom complet <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="nom"
              name="nom"
              required
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-3 text-zinc-900 focus:border-acogrami-green focus:outline-none focus:ring-1 focus:ring-acogrami-green dark:border-zinc-700 dark:text-white"
              placeholder="Djeinab Ab"
            />
          </div>

          {/* Champ Email */}
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Adresse email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-3 text-zinc-900 focus:border-acogrami-green focus:outline-none focus:ring-1 focus:ring-acogrami-green dark:border-zinc-700 dark:text-white"
              placeholder="djeinab@exemple.com"
            />
          </div>
        </div>

        {/* Champ Sujet */}
        <div>
          <label htmlFor="sujet" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Sujet de votre message <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="sujet"
            name="sujet"
            required
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-3 text-zinc-900 focus:border-acogrami-green focus:outline-none focus:ring-1 focus:ring-acogrami-green dark:border-zinc-700 dark:text-white"
            placeholder="Demande d'informations"
          />
        </div>

        {/* Champ Message */}
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Votre message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="w-full resize-none rounded-lg border border-zinc-300 bg-transparent px-4 py-3 text-zinc-900 focus:border-acogrami-green focus:outline-none focus:ring-1 focus:ring-acogrami-green dark:border-zinc-700 dark:text-white"
            placeholder="Comment pouvons-nous vous aider ?"
          />
        </div>

        {/* Bouton de soumission */}
        <button
          type="submit"
          disabled={isSubmitting || isSuccess}
          className={`group flex w-full items-center justify-center gap-2 rounded-lg py-3.5 font-semibold text-white transition-all ${isSuccess
            ? "bg-green-600"
            : "bg-acogrami-accent hover:bg-acogrami-earth disabled:opacity-70"
            }`}
        >
          {isSubmitting ? (
            "Envoi en cours..."
          ) : isSuccess ? (
            "Message envoyé avec succès !"
          ) : (
            <>
              Envoyer le message
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>

        {isSuccess && (
          <p className="text-center text-sm text-green-600 dark:text-green-400">
            Nous avons bien reçu votre message. Nous vous répondrons dans les plus brefs délais.
          </p>
        )}
      </form>
    </div>
  );
}
