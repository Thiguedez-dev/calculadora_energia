
"use client";

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AppHeader from '@/components/conta-flex/header';
import EnergyMatrixChart from '@/components/conta-flex/energy-matrix-chart';
import ElectricalMatrixChart from '@/components/conta-flex/electrical-matrix-chart';

export default function InfoPage() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <AppHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
            <Button asChild variant="ghost" className="mb-4">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para a Calculadora
              </Link>
            </Button>
          
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>O que é a Matriz Energética?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  A matriz energética representa o conjunto de fontes de energia utilizadas por um país, estado ou região para suprir suas necessidades energéticas. Ela abrange todas as formas de energia consumidas, desde a eletricidade que ilumina nossas casas até o combustível que move nossos veículos.
                </p>
                <p>
                  Analisar a matriz energética é fundamental para entender a dependência de um país em relação a certas fontes de energia, avaliar seu impacto ambiental e planejar o futuro do setor energético. Uma matriz diversificada, com forte presença de fontes renováveis, é geralmente mais segura, sustentável e resiliente.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Matriz Energética Brasileira 2024</CardTitle>
                <CardDescription>
                  A seguir, apresentamos a distribuição das fontes de energia que compõem a matriz energética do Brasil em 2024.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EnergyMatrixChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>O que é a Matriz Elétrica?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  A matriz elétrica é um recorte da matriz energética e representa o conjunto de fontes utilizadas exclusivamente para a geração de energia elétrica. Enquanto a matriz energética inclui fontes para transportes (gasolina, diesel) e aquecimento (gás natural), a matriz elétrica foca apenas no que é transformado em eletricidade.
                </p>
                <p>
                  No Brasil, a matriz elétrica é predominantemente renovável, graças à grande participação das usinas hidrelétricas.
                </p>
              </CardContent>
            </Card>

             <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Matriz Elétrica Brasileira 2024</CardTitle>
                <CardDescription>
                  Distribuição das fontes para geração de energia elétrica no Brasil em 2024.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ElectricalMatrixChart />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
