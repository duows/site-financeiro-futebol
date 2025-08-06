// app/times/[slug]/page.tsx
"use client";

// Importações diretas para referenciar os tipos
import type { LineProps } from 'recharts';
import type { TooltipProps } from 'recharts';
import type { LegendProps } from 'recharts';
import type { XAxisProps } from 'recharts';
import type { YAxisProps } from 'recharts';

import { LineChart as RechartsLineChart, Line as RechartsLine, XAxis as RechartsXAxis, YAxis as RechartsYAxis, CartesianGrid as RechartsCartesianGrid, Tooltip as RechartsTooltip, Legend as RechartsLegend } from 'recharts';

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

// Importações dinâmicas usando a sintaxe 'typeof' para garantir a tipagem correta
const LineChart = dynamic(() => Promise.resolve(RechartsLineChart), { ssr: false });
const Line = dynamic(() => Promise.resolve(RechartsLine as React.ComponentType<LineProps>), { ssr: false });
const XAxis = dynamic(() => Promise.resolve(RechartsXAxis as React.ComponentType<XAxisProps>), { ssr: false });
const YAxis = dynamic(() => Promise.resolve(RechartsYAxis as React.ComponentType<YAxisProps>), { ssr: false });
const CartesianGrid = dynamic(() => Promise.resolve(RechartsCartesianGrid), { ssr: false });
const Tooltip = dynamic(() => Promise.resolve(RechartsTooltip as React.ComponentType<TooltipProps<any, any>>), { ssr: false });
const Legend = dynamic(() => Promise.resolve(RechartsLegend as React.ComponentType<LegendProps>), { ssr: false });


// Outras importações de componentes que não precisam ser dinâmicos
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import { TeamInfo } from "@/lib/teams";
import { FinancialData } from "@/lib/mock-data";


// Define o tipo de dados que a página espera receber da API
interface CombinedTeamData extends TeamInfo, FinancialData {}

async function getTeamData(slug: string): Promise<CombinedTeamData | null> {
    const res = await fetch(`http://localhost:3000/api/times/${slug}`, {
      // Cache os dados por um tempo para evitar muitas requisições
      next: { revalidate: 3600 } // Revalida a cada hora
    });
    
    if (res.status === 404) {
        notFound(); // Lança o erro 404 do Next.js
    }
    if (!res.ok) {
      console.error(`Failed to fetch data for ${slug}: ${res.statusText}`);
      return null;
    }
    return res.json();
}

export default async function TeamPage({
    params,
}: {
    params: { slug: string };
}) {
    const { slug } = params;
    const data = await getTeamData(slug);

    if (!data) {
        // notFound() já lida com 404, mas este caso é para outros erros de fetch
        return (
            <div className="container mx-auto p-8 text-center">
                <h1 className="text-4xl font-bold">Erro ao carregar dados do time</h1>
                <p className="mt-4">Não foi possível obter os dados financeiros para {slug}.</p>
                <Button asChild className="mt-6">
                    <Link href="/times">Voltar para lista</Link>
                </Button>
            </div>
        );
    }

    // Agora 'data' já contém tanto teamInfo quanto financialData
    const teamInfo = data;
    const financialData = data;

    const latestReceita = financialData.receitas.at(-1);
    const latestDespesa = financialData.despesas.at(-1);
    const latestDivida = financialData.dividas.at(-1);

    const superavit =
        latestReceita && latestDespesa
            ? latestReceita.total - latestDespesa.total
            : 0;

    // Predição de Receita (exemplo simples)
    const predictionData = [
        ...financialData.receitas.map((d) => ({ ...d, tipo: "histórico" })),
    ];
    if (latestReceita) {
        const lastValue = latestReceita.total;
        // Projeta 2 anos futuros
        predictionData.push({
            ano: latestReceita.ano + 1,
            total: lastValue * 1.05, // Crescimento de 5%
            tv: 0, jogadores: 0, socios: 0, marketing: 0, tipo: "previsão",
        });
        predictionData.push({
            ano: latestReceita.ano + 2,
            total: lastValue * 1.05 * 1.05, // Crescimento de 5% sobre o ano anterior
            tv: 0, jogadores: 0, socios: 0, marketing: 0, tipo: "previsão",
        });
    }

    return (
        <div className="container mx-auto p-8">
            {/* Cabeçalho */}
            <header className="flex items-center justify-between mb-8">
                <Link
                    href="/times"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:underline"
                >
                    <ArrowLeft size={16} /> Voltar para lista
                </Link>
                <div className="flex items-center gap-4">
                    <Image
                        src={teamInfo.logo}
                        alt={teamInfo.name}
                        width={64}
                        height={64}
                    />
                    <h1 className="text-4xl font-bold">{teamInfo.name}</h1>
                </div>
                {/* Seletor de Ano */}
                <Select defaultValue={String(latestReceita?.ano)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Ano" />
                    </SelectTrigger>
                    <SelectContent>
                        {financialData.receitas.map((d) => (
                            <SelectItem key={d.ano} value={String(d.ano)}>
                                {d.ano}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </header>

            {/* Conteúdo com abas */}
            <Tabs defaultValue="resumo">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="resumo">Resumo</TabsTrigger>
                    <TabsTrigger value="receitas">Receitas</TabsTrigger>
                    <TabsTrigger value="divida">Dívida</TabsTrigger>
                    <TabsTrigger value="predicao">Predição</TabsTrigger>
                </TabsList>
                
                {/* Aba de Resumo */}
                <TabsContent value="resumo" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card>
                            <CardHeader><CardTitle>Receita Total</CardTitle></CardHeader>
                            <CardContent className="text-4xl font-bold">
                                R$ {latestReceita?.total?.toLocaleString('pt-BR') ?? 0} milhões
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader><CardTitle>Superávit / Déficit</CardTitle></CardHeader>
                            <CardContent
                                className={`text-4xl font-bold ${
                                    superavit >= 0 ? "text-green-600" : "text-red-600"
                                }`}
                            >
                                R$ {superavit.toLocaleString('pt-BR')} milhões
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader><CardTitle>Dívida Líquida</CardTitle></CardHeader>
                            <CardContent className="text-4xl font-bold">
                                R$ {latestDivida?.total?.toLocaleString('pt-BR') ?? 0} milhões
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
                
                {/* Aba de Receitas */}
                <TabsContent value="receitas" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Evolução de Receitas (últimos anos)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer config={{}} className="h-64 w-full">
                                <LineChart data={financialData.receitas}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="ano" />
                                    <YAxis />
                                    <Tooltip content={<ChartTooltipContent />} />
                                    <Legend />
                                    <Line type="monotone" dataKey="total" stroke="#8884d8" name="Receita Total" />
                                    <Line type="monotone" dataKey="tv" stroke="#82ca9d" name="TV" />
                                    <Line type="monotone" dataKey="jogadores" stroke="#ffc658" name="Venda Jogadores" />
                                </LineChart>
                            </ChartContainer>
                            <Table className="mt-6">
                                <TableCaption>Demonstrativo de Receitas</TableCaption>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Ano</TableHead>
                                        <TableHead>Total (milhões)</TableHead>
                                        <TableHead>TV (milhões)</TableHead>
                                        <TableHead>Jogadores (milhões)</TableHead>
                                        <TableHead>Sócios (milhões)</TableHead>
                                        <TableHead>Marketing (milhões)</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {financialData.receitas.map((item) => (
                                        <TableRow key={item.ano}>
                                            <TableCell>{item.ano}</TableCell>
                                            <TableCell>{item.total.toLocaleString('pt-BR')}</TableCell>
                                            <TableCell>{item.tv.toLocaleString('pt-BR')}</TableCell>
                                            <TableCell>{item.jogadores.toLocaleString('pt-BR')}</TableCell>
                                            <TableCell>{item.socios?.toLocaleString('pt-BR') ?? 'N/A'}</TableCell>
                                            <TableCell>{item.marketing?.toLocaleString('pt-BR') ?? 'N/A'}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Dívida */}
                <TabsContent value="divida" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Evolução da Dívida (últimos anos)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer config={{}} className="h-64 w-full">
                                <LineChart data={financialData.dividas}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="ano" />
                                    <YAxis />
                                    <Tooltip content={<ChartTooltipContent />} />
                                    <Legend />
                                    <Line type="monotone" dataKey="total" stroke="#e53e3e" name="Dívida Total" />
                                </LineChart>
                            </ChartContainer>
                            <Table className="mt-6">
                                <TableCaption>Demonstrativo de Dívida</TableCaption>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Ano</TableHead>
                                        <TableHead>Dívida Total (milhões)</TableHead>
                                        <TableHead>Bancos (milhões)</TableHead>
                                        <TableHead>Fiscais (milhões)</TableHead>
                                        <TableHead>Outros (milhões)</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {financialData.dividas.map((item) => (
                                        <TableRow key={item.ano}>
                                            <TableCell>{item.ano}</TableCell>
                                            <TableCell>{item.total.toLocaleString('pt-BR')}</TableCell>
                                            <TableCell>{item.bancos?.toLocaleString('pt-BR') ?? 'N/A'}</TableCell>
                                            <TableCell>{item.fiscais?.toLocaleString('pt-BR') ?? 'N/A'}</TableCell>
                                            <TableCell>{item.outros?.toLocaleString('pt-BR') ?? 'N/A'}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Predição */}
                <TabsContent value="predicao" className="mt-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Predição de Receita</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ChartContainer config={{}} className="h-64 w-full">
                                <LineChart data={predictionData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="ano" />
                                    <YAxis />
                                    <Tooltip content={<ChartTooltipContent />} />
                                    <Legend />
                                    <Line
                                        type="monotone"
                                        dataKey="total"
                                        stroke="#3182ce"
                                        name="Receita (Histórico)"
                                        dot={false}
                                        filter="url(#predictionGradient)" // Adiciona um filtro para o gradiente
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="total"
                                        stroke="#a0aec0" // Cor para a linha de previsão
                                        strokeDasharray="5 5" // Linha pontilhada para previsão
                                        name="Receita (Previsão)"
                                        dot={false}
                                        data={predictionData.filter(d => d.tipo === 'previsão')} // Apenas dados de previsão
                                    />
                                    {/* Definição do gradiente para a linha histórica */}
                                    <defs>
                                        <linearGradient id="predictionGradient" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stopColor="#3182ce" />
                                            <stop offset="100%" stopColor="#8884d8" />
                                        </linearGradient>
                                    </defs>
                                </LineChart>
                            </ChartContainer>
                            <Table className="mt-6">
                                <TableCaption>Predição de Receita (valores em milhões)</TableCaption>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Ano</TableHead>
                                        <TableHead>Receita Total</TableHead>
                                        <TableHead>Tipo</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {predictionData.map((item) => (
                                        <TableRow key={item.ano}>
                                            <TableCell>{item.ano}</TableCell>
                                            <TableCell>{item.total.toLocaleString('pt-BR')}</TableCell>
                                            <TableCell>{item.tipo === 'previsão' ? 'Previsão' : 'Histórico'}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                            <p className="mt-4 text-sm text-muted-foreground">
                                * Esta é uma previsão simples baseada em dados históricos e uma taxa de crescimento de 5% ao ano.
                                Não considera eventos futuros, mudanças de mercado ou fatores externos que podem impactar a receita.
                            </p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}