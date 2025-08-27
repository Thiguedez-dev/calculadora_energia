"use client"

import type { FC } from 'react';
import { motion } from 'framer-motion';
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
    <Card className="border-primary/50 shadow-lg">
      <CardHeader>
        <CardTitle className="text-center text-2xl font-bold text-primary">
          Resultado da Estimativa
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <div className="flex flex-col sm:flex-row justify-around items-center gap-6">
          <motion.div 
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3 text-lg text-muted-foreground">
              <Gauge className="h-6 w-6" />
              <span>Consumo Total</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {results.totalKwh.toFixed(2).replace('.', ',')} <span className="text-2xl font-medium text-muted-foreground">kWh</span>
            </p>
          </motion.div>
          
          <Separator orientation="vertical" className="h-16 hidden sm:block" />
          <Separator orientation="horizontal" className="w-full sm:hidden" />

          <motion.div 
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 text-lg text-muted-foreground">
              <DollarSign className="h-6 w-6" />
              <span>Custo Estimado da Fatura</span>
            </div>
            <p className="text-4xl font-bold text-primary">
              {formatCurrency(results.totalCost)}
            </p>
          </motion.div>
        </div>
        <p className="text-xs text-muted-foreground pt-4">
          *Este é um valor estimado. A fatura real pode variar devido a impostos adicionais, bandeiras tarifárias e outros fatores.
        </p>
      </CardContent>
    </Card>
  );
};

export default ResultsDisplay;
