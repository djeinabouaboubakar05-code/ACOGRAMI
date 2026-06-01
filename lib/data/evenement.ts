// Interface pour un événement
export type Evenement = {
    id: number;
    titre: string;
    description: string;
    dateDebut: string;
    lieu: string;
    statut: "VALIDE" | "EN_ATTENTE" | "TERMINE";
  };
  
  // Données mockées des événements à venir (dates en 2026)
  export const EVENEMENTS_MOCK: Evenement[] = [
    {
      id: 1,
      titre: "Assemblée Générale du Village Bamougoum",
      description: "Réunion annuelle pour discuter des projets de développement et des initiatives culturelles du village. Tous les membres sont invités à participer.",
      dateDebut: "15 Juin 2026",
      lieu: "Ngaoundéré, Salle polyvalente du Grand Mifi",
      statut: "VALIDE"
    },
    {
      id: 2,
      titre: "Fête de la Culture du Grand Mifi",
      description: "Célébration des traditions à travers la musique, la danse, l'artisanat et la gastronomie des 10 villages. Stands d'exposition, concours de danses traditionnelles et repas communautaire.",
      dateDebut: "20 Août 2026",
      lieu: "Place publique de la mairie, Bafoussam",
      statut: "VALIDE"
    },
    {
      id: 3,
      titre: "Séminaire sur la Préservation du Patrimoine",
      description: "Atelier de formation et d'échange sur les bonnes pratiques pour préserver notre patrimoine culturel et le transmettre aux jeunes générations.",
      dateDebut: "5 Octobre 2026",
      lieu: "Centre culturel de Baham",
      statut: "EN_ATTENTE"
    },
    {
      id: 4,
      titre: "Journée Portes Ouvertes ACOGRAMI",
      description: "Présentation des activités de l'association, des projets en cours et session d'information pour les nouveaux membres potentiels.",
      dateDebut: "12 Décembre 2026",
      lieu: "Siège ACOGRAMI, Dschang",
      statut: "VALIDE"
    }
  ];