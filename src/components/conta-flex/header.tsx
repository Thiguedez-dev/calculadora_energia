"use client"

import { Zap } from 'lucide-react';

const AppHeader = () => (
  <header className="bg-card border-b shadow-sm">
    <div className="container mx-auto px-8 py-4">
      <div className="flex items-center justify-start space-x-3">
        <Zap className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline tracking-tight text-foreground">
          EnergyWise
        </h1>
      </div>
    </div>
  </header>
);

export default AppHeader;

    