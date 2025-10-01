
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Calculator, Loader2, AlertTriangle, Info } from 'lucide-react';
import SettingsAccordion from '@/components/conta-flex/settings-accordion';
import ResultsDisplay from '@/components/conta-flex/results-display';
import type { Settings, Results, Room, TariffFlag } from '@/app/page';
import ConsumptionChart from '@/components/conta-flex/consumption-chart';
import ConsumptionBarChart from '@/components/conta-flex/consumption-bar-chart';
import EnergyTipsDashboard from './energy-tips-dashboard';

interface SidebarProps {
    settings: Settings;
    onSettingsChange: (field: keyof Settings, value: string) => void;
    results: Results | null;
    setResults: (results: Results | null) => void;
    rooms: Room[];
    tariffFlagValues: Record<TariffFlag, number>;
}

export default function Sidebar({ settings, onSettingsChange, results, setResults, rooms, tariffFlagValues }: SidebarProps) {
    const [isCalculating, setIsCalculating] = useState(false);
    const { toast } = useToast();

    const handleCalculate = () => {
        setIsCalculating(true);
        setResults(null);

        const tariff = parseFloat(settings.tariff.replace(',', '.'));
        const tax = parseFloat(settings.tax.replace(',', '.'));
        const fixedFee = parseFloat(settings.fixedFee.replace(',', '.'));
        
        const tariffFlagValue = tariffFlagValues[settings.tariffFlag] || 0;
        
        if (isNaN(tariff) || isNaN(tax) || isNaN(fixedFee)) {
          toast({
            variant: "destructive",
            title: "Valores de Configuração Inválidos",
            description: "Verifique se os valores de tarifa, impostos e taxa fixa são números válidos.",
            icon: <AlertTriangle className="h-4 w-4" />,
          });
          setIsCalculating(false);
          return;
        }
        
        const allSelectedAppliances = rooms.flatMap(room => room.appliances.filter(app => app.selected));
        
        let totalKwh = 0;
        for (const app of allSelectedAppliances) {
          const power = parseFloat(app.power.replace(',', '.'));
          const hours = parseFloat(app.hoursPerDay.replace(',', '.'));
          const days = parseFloat(app.daysPerMonth.replace(',', '.'));

          if (!isNaN(power) && !isNaN(hours) && !isNaN(days)) {
            totalKwh += (power * hours * days) / 1000;
          }
        }

        const baseCost = totalKwh * tariff;
        const tariffFlagCost = totalKwh * tariffFlagValue;
        const costBeforeTax = baseCost + tariffFlagCost;
        const costWithTax = costBeforeTax * (1 + tax / 100);
        const totalCost = costWithTax + fixedFee;

        setTimeout(() => {
          setResults({ totalKwh, totalCost });
          setIsCalculating(false);
          const resultsElement = document.getElementById('results-section');
          if(resultsElement) {
            resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start'});
          }
        }, 1000); 
    };

    return (
        <aside className="w-full bg-card p-6 flex flex-col gap-8">
            <SettingsAccordion settings={settings} onSettingsChange={onSettingsChange} />
            
            <div className="text-center">
                <Button size="lg" onClick={handleCalculate} disabled={isCalculating} className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg transition-transform transform hover:scale-105 w-full">
                {isCalculating ? (
                    <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Calculando...
                    </>
                ) : (
                    <>
                    <Calculator className="mr-2" />
                    Calcular Custo
                    </>
                )}
                </Button>
            </div>

            {results && (
                <motion.div
                id="results-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
                >
                  <ResultsDisplay results={results} />
                  <ConsumptionChart rooms={rooms} />
                  <ConsumptionBarChart rooms={rooms} />
                  <EnergyTipsDashboard rooms={rooms} />
                </motion.div>
            )}

            <div className="mt-auto pt-8 text-center">
                 <Button asChild variant="outline">
                    <Link href="/info">
                        <Info className="mr-2 h-4 w-4" />
                        Saiba Mais
                    </Link>
                 </Button>
            </div>
        </aside>
    );
}
