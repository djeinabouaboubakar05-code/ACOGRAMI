export type ActualiteCategorie =
  | "evenements"
  | "culture"
  | "projets"
  | "communaute";

export interface ActualiteMock {
  id: string;
  titre: string;
  extrait: string;
  categorie: ActualiteCategorie;
  date: string;
  imagePlaceholder: string;
  slug?: string;
}

export const ACTUALITES_MOCK: ActualiteMock[] = [
  {
    id: "1",
    titre: "Journée culturelle bamiléké à Ngaoundéré",
    extrait:
      "Une journée dédiée aux danses, aux traditions et au partage entre les villages de la Mifi réunis à l'ACOGRAMI.",
    categorie: "culture",
    date: "2026-03-15",
    imagePlaceholder: "culture",
  },
  {
    id: "2",
    titre: "Projet solidarité jeunesse 2026",
    extrait:
      "Encadrement des jeunes membres autour de l'entraide, du mentorat et de l'insertion sociale au sein de la communauté.",
    categorie: "projets",
    date: "2026-02-20",
    imagePlaceholder: "projets",
  },
  {
    id: "3",
    titre: "Assemblée générale annuelle",
    extrait:
      "Bilan des actions de l'association, échanges avec les responsables de village et perspectives pour l'année.",
    categorie: "evenements",
    date: "2026-01-10",
    imagePlaceholder: "evenements",
  },
];

export const CATEGORIE_LABELS: Record<ActualiteCategorie, string> = {
  evenements: "Événements",
  culture: "Culture",
  projets: "Projets",
  communaute: "Communauté",
};
