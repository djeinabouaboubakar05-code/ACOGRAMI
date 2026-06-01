export const VILLAGES = [
  "Bamougoum",
  "Bayangam",
  "Baleng",
  "Bamendjou",
  "Bangou",
  "Batoufam",
  "Bandjoun",
  "Badenkop",
  "Baméka",
  "Batié",
  "Bapa",
  "Bangam",
  "Bandrefam",
  "Bafoussam",
  "Bahouan",
  "Baham",
] as const;

export type VillageName = (typeof VILLAGES)[number];
