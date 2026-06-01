// components/actualites/UpcomingEvents.tsx
import { EVENEMENTS_MOCK } from "@/lib/data/evenement";

export default function UpcomingEvents() {
  // Filtrer uniquement les événements VALIDES et les trier par date
  const evenementsAVenir = EVENEMENTS_MOCK
    .filter(event => event.statut === "VALIDE")
    .sort((a, b) => {
      // Tri simple basé sur l'ordre des mois (à améliorer avec des vraies dates)
      const moisOrdre = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];

      const moisA = moisOrdre.findIndex(m => a.dateDebut.includes(m));
      const moisB = moisOrdre.findIndex(m => b.dateDebut.includes(m));
      return moisA - moisB;
    });

  if (evenementsAVenir.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <p className="text-gray-500">Aucun événement à venir pour le moment.</p>
        <p className="text-gray-400 text-sm mt-2">Revenez bientôt !</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* En-tête avec fond vert */}
      <div className="px-6 py-4" style={{ backgroundColor: '#1B4D3E' }}>
        <h2 className="text-xl font-bold" style={{ color: '#CC7722' }}>
          Événements à venir
        </h2>
        <p className="text-gray-300 text-sm mt-1">
          Ne manquez pas nos prochains rendez-vous
        </p>
      </div>

      {/* Liste des événements */}
      <div className="divide-y divide-gray-100">
        {evenementsAVenir.map((event) => (
          <div key={event.id} className="p-5 hover:bg-gray-50 transition-colors duration-200">
            {/* Titre */}
            <h3 className="font-bold text-lg mb-2" style={{ color: '#1B4D3E' }}>
              {event.titre}
            </h3>

            {/* Date et lieu - côte à côte sur desktop, colonne sur mobile */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-3 text-sm">
              <div className="flex items-center" style={{ color: '#A0522D' }}>
                <span>{event.dateDebut}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <span>{event.lieu}</span>
              </div>
              {/* Badge statut */}
              <div className="flex items-center">
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: '#F8F9FA',
                    color: '#1B4D3E',
                    borderWidth: '1px',
                    borderColor: '#CC7722'
                  }}
                >
                  Confirmé
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {event.description}
            </p>
          </div>
        ))}
      </div>

      {/* Pied de carte avec lien (optionnel) */}
      <div className="px-5 py-3 border-t border-gray-100" style={{ backgroundColor: '#F8F9FA' }}>
        <a
          href="/evenements"
          className="text-sm font-medium hover:underline flex items-center"
          style={{ color: '#CC7722' }}
        >
          Voir tous les événements
          <span className="ml-1">→</span>
        </a>
      </div>
    </div>
  );
}