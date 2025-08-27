"use client"

import { Zap } from 'lucide-react';

const AppHeader = () => (
  <header className="bg-card border-b shadow-sm">
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-center space-x-3">
        <Zap className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">
          ContaFlex
        </h1>
      </div>
      <p className="text-center text-muted-foreground mt-1">
        Sua calculadora de consumo de energia inteligente
      </p>
    </div>
  </header>
);

export default AppHeader;
