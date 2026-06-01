import type { Metadata } from "next";
import { DonationSection } from "@/components/soutenir/DonationSection";
import { CotisationSection } from "@/components/soutenir/CotisationSection";
import { AdhesionForm } from "@/components/soutenir/AdhesionForm";

export const metadata: Metadata = {
  title: "Soutenir & Rejoindre",
  description: "Soutenez les projets de l'ACOGRAMI par un don, payez votre cotisation de membre, ou soumettez une demande d'adhésion à l'association.",
};

export default function SoutenirPage() {
  return (
    <div className="bg-white dark:bg-zinc-950">
      {/* En-tête de page */}
      <div className="border-b border-acogrami-green/10 bg-acogrami-light py-12 dark:border-white/10 dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <h1 className="text-4xl font-bold text-acogrami-green dark:text-white mb-4">
            Soutenir & Rejoindre l'ACOGRAMI
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
            Votre soutien est essentiel pour pérenniser nos actions culturelles et de solidarité. 
            Découvrez comment contribuer ou rejoindre notre communauté grandissante.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {/* Section haute : Dons (gauche) et Cotisation (droite) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Bloc Don (pour tous) */}
          <DonationSection />

          {/* Bloc Cotisation (réservé aux membres) */}
          <CotisationSection />
        </div>

        {/* Section basse : Formulaire d'adhésion */}
        <AdhesionForm />
      </div>
    </div>
  );
}
