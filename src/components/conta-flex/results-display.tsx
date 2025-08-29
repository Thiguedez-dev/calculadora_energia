"use client"

import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Gauge, DollarSign } from 'lucide-react';
import type { Results } from '@/app/page';

interface ResultsDisplayProps {
  results: Results;
}

const ResultsDisplay: FC<ResultsDisplayProps> = ({ results }) => {
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">
          Resumo da Simulação
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-center">
        <div className="flex justify-around items-center gap-4">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Gauge className="h-4 w-4" />
              <span>Consumo Total</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {results.totalKwh.toFixed(2).replace('.', ',')} <span className="text-lg font-medium text-muted-foreground">kWh</span>
            </p>
          </div>
          
          <Separator orientation="vertical" className="h-12" />

          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>Custo Estimado</span>
            </div>
            <p className="text-2xl font-bold text-primary">
              {formatCurrency(results.totalCost)}
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground pt-2">
          *Este é um valor estimado e pode variar.
        </p>
      </CardContent>
    </Card>
  );
};

export default ResultsDisplay;

    