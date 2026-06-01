export type ProjetStatut = "EN_ATTENTE" | "VALIDE" | "REJETE";

export interface Projet {
    id: string;
    titre: string;
    description: string;
    statut: ProjetStatut;
    image?: string;
    soumisPar: string;
    createdAt: string;
}

export const PROJETS_MOCK: Projet[] = [
    {
        id: "1",
        titre: "Construction d'un puits à Bamougoum",
        description: "Projet d'accès à l'eau potable pour le village de Bamougoum. Financement des matériaux et main-d'œuvre locale.",
        statut: "VALIDE",
        soumisPar: "Chef de village Bamougoum",
        createdAt: "2026-05-01"
    },
    {
        id: "2",
        titre: "Rénovation de l'école primaire de Bayangam",
        description: "Réfection des toitures et achat de nouveaux équipements scolaires pour les 120 élèves.",
        statut: "VALIDE",
        soumisPar: "Responsable éducatif",
        createdAt: "2026-04-15"
    },
    {
        id: "3",
        titre: "Festival culturel inter-villages",
        description: "Organisation d'une grande fête rassemblant les 16 villages autour de la musique et danse traditionnelles.",
        statut: "EN_ATTENTE",
        soumisPar: "Comité culturel",
        createdAt: "2026-05-20"
    },
    {
        id: "4",
        titre: "Micro-crédit pour femmes entrepreneures",
        description: "Soutien aux petites activités génératrices de revenus pour les femmes des 16 villages.",
        statut: "VALIDE",
        soumisPar: "Association des femmes",
        createdAt: "2026-04-28"
    }
];