// lib/teams.ts
export interface TeamInfo {
  slug: string;
  name: string;
  logo: string;
  group?: string; // Opcional, se nem todos tiverem
}

export const teams: TeamInfo[] = [
  { slug: 'flamengo', name: 'Clube de Regatas do Flamengo', logo: '/escudos/flamengo.svg', group: 'Série A' },
  { slug: 'palmeiras', name: 'Sociedade Esportiva Palmeiras', logo: '/escudos/palmeiras.svg', group: 'Série A' },
  { slug: 'corinthians', name: 'Sport Club Corinthians Paulista', logo: '/escudos/corinthians.svg', group: 'Série A' },
  { slug: 'sao-paulo', name: 'São Paulo Futebol Clube', logo: '/escudos/sao-paulo.svg', group: 'Série A' },
  // Adicione outros times aqui...
];