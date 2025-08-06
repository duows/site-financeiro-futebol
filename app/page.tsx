// app/page.tsx
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  // Dados de exemplo para o carrossel. No futuro, você pode buscar isso de uma API.
  const featuredTeams = [
    { name: "Flamengo", slug: "flamengo", logo: "/escudos/flamengo.svg" },
    { name: "Palmeiras", slug: "palmeiras", logo: "/escudos/palmeiras.svg" },
    { name: "Corinthians", slug: "corinthians", logo: "/escudos/corinthians.svg" },
    { name: "São Paulo", slug: "sao-paulo", logo: "/escudos/sao-paulo.svg" },
  ];

  return (
    <main className="flex flex-col items-center justify-center p-24">
      <h1 className="text-5xl font-bold mb-8">Análise Financeira do Futebol</h1>
      <p className="text-xl text-muted-foreground mb-12 text-center max-w-2xl">
        Explore os balanços financeiros dos principais clubes de futebol brasileiro de forma simples e visual.
      </p>

      <section className="mb-12 w-full max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4 text-center">Clubes em Destaque</h2>
        <Carousel className="w-full">
          <CarouselContent className="-ml-1">
            {featuredTeams.map((team, index) => (
              <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/3">
                <Link href={`/times/${team.slug}`}>
                  <div className="p-4 bg-card rounded-xl border flex flex-col items-center justify-center gap-4 hover:bg-muted/50 transition-colors">
                    <Image src={team.logo} alt={team.name} width={64} height={64} />
                    <span className="text-lg font-medium">{team.name}</span>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          {/* Adicione botões de navegação do carrossel se quiser */}
        </Carousel>
      </section>

      <Button asChild>
        <Link href="/times">Ver todos os times</Link>
      </Button>
    </main>
  );
}