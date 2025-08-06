// app/times/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";

// Dados de exemplo para a lista de times. No futuro, você buscará isso de uma API.
const teamsList = [
  { name: "Flamengo", slug: "flamengo", logo: "/escudos/flamengo.svg", group: "Série A" },
  { name: "Palmeiras", slug: "palmeiras", logo: "/escudos/palmeiras.svg", group: "Série A" },
  { name: "Corinthians", slug: "corinthians", logo: "/escudos/corinthians.svg", group: "Série A" },
  { name: "São Paulo", slug: "sao-paulo", logo: "/escudos/sao-paulo.svg", group: "Série A" },
  // Adicione outros times aqui...
];

export default function TimesPage() {
  return (
    <main className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Clubes Disponíveis</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {teamsList.map((team, index) => (
          <Link key={index} href={`/times/${team.slug}`}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-semibold">{team.name}</CardTitle>
                <Badge variant="secondary">{team.group}</Badge>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Image src={team.logo} alt={team.name} width={96} height={96} />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}