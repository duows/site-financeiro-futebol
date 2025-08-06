// app/api/times/[slug]/route.ts
import { NextResponse } from 'next/server';
import { teams, TeamInfo } from '@/lib/times'; // Importa a lista de times e o tipo
import { financialData, FinancialData } from '@/lib/mock-data'; // Importa os dados financeiros mock

// Define o tipo combinado que a API retornará
interface CombinedTeamData extends TeamInfo, FinancialData {}

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const { slug } = params;

  // Encontra as informações do time pelo slug
  const teamInfo = teams.find(t => t.slug === slug);
  if (!teamInfo) {
    return NextResponse.json({ error: 'Time not found' }, { status: 404 });
  }

  // Busca os dados financeiros mock (futuramente do banco de dados)
  const data = financialData[slug]; // Não precisa de 'as keyof typeof financialData' aqui se financialData for Record<string, FinancialData>

  if (!data) {
    // Retorna 404 se não houver dados financeiros para o time, mesmo que o time exista
    return NextResponse.json({ error: 'Financial data not found for this team' }, { status: 404 });
  }

  // Combina as informações básicas com os dados financeiros
  const combinedData: CombinedTeamData = { ...teamInfo, ...data };
  return NextResponse.json(combinedData);
}