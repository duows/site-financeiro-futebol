// lib/mock-data.ts
export interface FinancialData {
  receitas: { ano: number; total: number; tv: number; jogadores: number; socios?: number; marketing?: number }[];
  despesas: { ano: number; total: number; salarios?: number; operacionais?: number }[];
  dividas: { ano: number; total: number; bancos?: number; fiscais?: number; outros?: number }[];
}

export const financialData: Record<string, FinancialData> = {
  'flamengo': {
    receitas: [
      { ano: 2022, total: 1000, tv: 300, jogadores: 400, socios: 150, marketing: 150 },
      { ano: 2023, total: 1200, tv: 350, jogadores: 500, socios: 170, marketing: 180 },
      { ano: 2024, total: 1350, tv: 400, jogadores: 550, socios: 190, marketing: 210 },
    ],
    despesas: [
      { ano: 2022, total: 800, salarios: 500, operacionais: 300 },
      { ano: 2023, total: 950, salarios: 600, operacionais: 350 },
      { ano: 2024, total: 1100, salarios: 700, operacionais: 400 },
    ],
    dividas: [
      { ano: 2022, total: 500, bancos: 200, fiscais: 150, outros: 150 },
      { ano: 2023, total: 450, bancos: 180, fiscais: 120, outros: 150 },
      { ano: 2024, total: 400, bancos: 160, fiscais: 100, outros: 140 },
    ],
  },
  'palmeiras': {
    receitas: [
      { ano: 2022, total: 950, tv: 280, jogadores: 380, socios: 120, marketing: 170 },
      { ano: 2023, total: 1050, tv: 300, jogadores: 420, socios: 140, marketing: 190 },
      { ano: 2024, total: 1150, tv: 320, jogadores: 460, socios: 160, marketing: 210 },
    ],
    despesas: [
      { ano: 2022, total: 750, salarios: 480, operacionais: 270 },
      { ano: 2023, total: 850, salarios: 550, operacionais: 300 },
      { ano: 2024, total: 950, salarios: 620, operacionais: 330 },
    ],
    dividas: [
      { ano: 2022, total: 300, bancos: 100, fiscais: 100, outros: 100 },
      { ano: 2023, total: 250, bancos: 80, fiscais: 90, outros: 80 },
      { ano: 2024, total: 200, bancos: 60, fiscais: 80, outros: 60 },
    ],
  },
  'corinthians': {
    receitas: [
      { ano: 2022, total: 800, tv: 250, jogadores: 300, socios: 100, marketing: 150 },
      { ano: 2023, total: 900, tv: 280, jogadores: 350, socios: 120, marketing: 150 },
      { ano: 2024, total: 1000, tv: 300, jogadores: 400, socios: 140, marketing: 160 },
    ],
    despesas: [
      { ano: 2022, total: 700, salarios: 450, operacionais: 250 },
      { ano: 2023, total: 800, salarios: 500, operacionais: 300 },
      { ano: 2024, total: 900, salarios: 550, operacionais: 350 },
    ],
    dividas: [
      { ano: 2022, total: 700, bancos: 300, fiscais: 250, outros: 150 },
      { ano: 2023, total: 650, bancos: 280, fiscais: 220, outros: 150 },
      { ano: 2024, total: 600, bancos: 250, fiscais: 200, outros: 150 },
    ],
  },
  'sao-paulo': {
    receitas: [
      { ano: 2022, total: 750, tv: 220, jogadores: 280, socios: 90, marketing: 160 },
      { ano: 2023, total: 850, tv: 250, jogadores: 320, socios: 100, marketing: 180 },
      { ano: 2024, total: 950, tv: 280, jogadores: 360, socios: 110, marketing: 200 },
    ],
    despesas: [
      { ano: 2022, total: 650, salarios: 400, operacionais: 250 },
      { ano: 2023, total: 750, salarios: 480, operacionais: 270 },
      { ano: 2024, total: 850, salarios: 560, operacionais: 290 },
    ],
    dividas: [
      { ano: 2022, total: 600, bancos: 250, fiscais: 200, outros: 150 },
      { ano: 2023, total: 550, bancos: 220, fiscais: 180, outros: 150 },
      { ano: 2024, total: 500, bancos: 200, fiscais: 150, outros: 150 },
    ],
  },
};