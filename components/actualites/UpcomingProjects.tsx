// components/actualites/UpcomingProjects.tsx
import { PROJETS_MOCK, Projet } from "@/lib/data/projets";

export default function UpcomingProjects() {
  // Filtrer uniquement les projets VALIDES (approuvés par l'admin)
  const projetsAvenir = PROJETS_MOCK
    .filter((projet: Projet) => projet.statut === "VALIDE")
    .sort((a: Projet, b: Projet) => {
      // Trier par date de création (plus récent d'abord)
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  if (projetsAvenir.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <p className="text-gray-500">Aucun projet à venir pour le moment.</p>
        <p className="text-gray-400 text-sm mt-2">Revenez bientôt !</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* En-tête avec fond vert */}
      <div className="px-6 py-4" style={{ backgroundColor: '#1B4D3E' }}>
        <h2 className="text-xl font-bold" style={{ color: '#CC7722' }}>
          Projets à venir
        </h2>
        <p className="text-gray-300 text-sm mt-1">
          Découvrez nos projets financés par l&apos;association
        </p>
      </div>

      {/* Liste des projets */}
      <div className="divide-y divide-gray-100">
        {projetsAvenir.map((projet: Projet) => (
          <div key={projet.id} className="p-5 hover:bg-gray-50 transition-colors duration-200">
            {/* Titre */}
            <h3 className="font-bold text-lg mb-2" style={{ color: '#1B4D3E' }}>
              {projet.titre}
            </h3>

            {/* Statut et date */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-3 text-sm">
              <div className="flex items-center" style={{ color: '#A0522D' }}>
                <span> {new Date(projet.createdAt).toLocaleDateString('fr-FR')}</span>
              </div>
              <div className="flex items-center">
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: '#E8F5E9',
                    color: '#2E7D32',
                    borderWidth: '1px',
                    borderColor: '#4CAF50'
                  }}
                >
                  ✓ Approuvé
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {projet.description}
            </p>
          </div>
        ))}
      </div>

      {/* Pied de carte avec lien */}
      <div className="px-5 py-3 border-t border-gray-100" style={{ backgroundColor: '#F8F9FA' }}>
        <a
          href="/projets"
          className="text-sm font-medium hover:underline flex items-center"
          style={{ color: '#CC7722' }}
        >
          Voir tous les projets
          <span className="ml-1">→</span>
        </a>
      </div>
    </div>
  );
}
