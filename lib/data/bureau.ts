export interface MembreBureau {
  id: string;
  nom: string;
  fonction: string;
  telephone?: string;
  email?: string;
}

export const BUREAU_MOCK: MembreBureau[] = [
  {
    id: "1",
    nom: "Président de l'ACOGRAMI",
    fonction: "Président",
    telephone: "654 96 60 95",
    email: "fobiezogang@yahoo.fr",
  },
  {
    id: "2",
    nom: "Vice-président(e)",
    fonction: "Vice-président",
    telephone: "—",
    email: "—",
  },
  {
    id: "3",
    nom: "Secrétaire général(e)",
    fonction: "Secrétaire général",
  },
  {
    id: "4",
    nom: "Trésorier(ère)",
    fonction: "Trésorier",
  },
  {
    id: "5",
    nom: "Responsable communication",
    fonction: "Communication",
  },
];
