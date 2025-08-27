"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { suggestPowerConsumption, type SuggestPowerConsumptionInput } from '@/ai/flows/suggest-power-consumption';
import { Calculator, PlusCircle, AlertTriangle, Loader2 } from 'lucide-react';
import AppHeader from '@/components/conta-flex/header';
import SettingsAccordion from '@/components/conta-flex/settings-accordion';
import RoomCard from '@/components/conta-flex/room-card';
import ResultsDisplay from '@/components/conta-flex/results-display';

export interface Appliance {
  id: string;
  name: string;
  power: string;
  hoursPerDay: string;
  daysPerMonth: string;
  selected: boolean;
  isAiLoading: boolean;
}

export interface Room {
  id: string;
  name: string;
  appliances: Appliance[];
}

export interface Settings {
  tariff: string;
  tax: string;
  fixedFee: string;
}

export interface Results {
  totalKwh: number;
  totalCost: number;
}

const initialRooms: Room[] = [
  {
    id: 'room-1', name: 'Quarto 1', appliances: [
      { id: 'app-1-1', name: 'Luz', power: '15', hoursPerDay: '6', daysPerMonth: '30', selected: true, isAiLoading: false },
      { id: 'app-1-2', name: 'Ar Condicionado', power: '1000', hoursPerDay: '8', daysPerMonth: '20', selected: true, isAiLoading: false },
    ]
  },
  {
    id: 'room-2', name: 'Quarto 2', appliances: [
      { id: 'app-2-1', name: 'Luz', power: '15', hoursPerDay: '4', daysPerMonth: '30', selected: true, isAiLoading: false },
      { id: 'app-2-2', name: 'Ventilador', power: '100', hoursPerDay: '8', daysPerMonth: '25', selected: true, isAiLoading: false },
    ]
  },
  {
    id: 'room-3', name: 'Banheiro', appliances: [
      { id: 'app-3-1', name: 'Luz', power: '10', hoursPerDay: '2', daysPerMonth: '30', selected: true, isAiLoading: false },
      { id: 'app-3-2', name: 'Chuveiro Elétrico', power: '5500', hoursPerDay: '0.5', daysPerMonth: '30', selected: true, isAiLoading: false },
    ]
  },
  {
    id: 'room-4', name: 'Cozinha', appliances: [
      { id: 'app-4-1', name: 'Luz', power: '20', hoursPerDay: '8', daysPerMonth: '30', selected: true, isAiLoading: false },
      { id: 'app-4-2', name: 'Geladeira', power: '150', hoursPerDay: '24', daysPerMonth: '30', selected: true, isAiLoading: false },
      { id: 'app-4-3', name: 'Fogão Elétrico', power: '1200', hoursPerDay: '1', daysPerMonth: '30', selected: true, isAiLoading: false },
      { id: 'app-4-4', name: 'Microondas', power: '1200', hoursPerDay: '0.25', daysPerMonth: '20', selected: true, isAiLoading: false },
    ]
  },
  {
    id: 'room-5', name: 'Sala', appliances: [
      { id: 'app-5-1', name: 'Luz', power: '15', hoursPerDay: '6', daysPerMonth: '30', selected: true, isAiLoading: false },
      { id: 'app-5-2', name: 'TV', power: '200', hoursPerDay: '5', daysPerMonth: '28', selected: true, isAiLoading: false },
    ]
  },
  {
    id: 'room-6', name: 'Corredor', appliances: [
      { id: 'app-6-1', name: 'Luz', power: '10', hoursPerDay: '10', daysPerMonth: '30', selected: true, isAiLoading: false },
    ]
  },
];


export default function Home() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [settings, setSettings] = useState<Settings>({ tariff: '0.45379', tax: '14', fixedFee: '15.50' });
  const [results, setResults] = useState<Results | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const { toast } = useToast();

  const handleSettingsChange = (field: keyof Settings, value: string) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleApplianceChange = (roomId: string, applianceId: string, field: keyof Appliance, value: string | boolean) => {
    setRooms(prevRooms => prevRooms.map(room => {
      if (room.id === roomId) {
        return {
          ...room,
          appliances: room.appliances.map(app =>
            app.id === applianceId ? { ...app, [field]: value } : app
          ),
        };
      }
      return room;
    }));
  };

  const addRoom = () => {
    const newRoom: Room = {
      id: `room-${Date.now()}`,
      name: `Novo Cômodo ${rooms.length + 1}`,
      appliances: []
    };
    setRooms(prev => [...prev, newRoom]);
  };

  const removeRoom = (roomId: string) => {
    setRooms(prev => prev.filter(room => room.id !== roomId));
  };
  
  const addAppliance = (roomId: string) => {
    const newAppliance: Appliance = {
      id: `app-${roomId}-${Date.now()}`,
      name: 'Novo Aparelho',
      power: '0',
      hoursPerDay: '0',
      daysPerMonth: '0',
      selected: true,
      isAiLoading: false
    };
    setRooms(prevRooms => prevRooms.map(room =>
      room.id === roomId ? { ...room, appliances: [...room.appliances, newAppliance] } : room
    ));
  };

  const removeAppliance = (roomId: string, applianceId: string) => {
    setRooms(prevRooms => prevRooms.map(room =>
      room.id === roomId ? { ...room, appliances: room.appliances.filter(app => app.id !== applianceId) } : room
    ));
  };

  const handleAiSuggest = async (roomId: string, applianceId: string, applianceName: string) => {
    handleApplianceChange(roomId, applianceId, 'isAiLoading', true);
    try {
      if (!applianceName.trim()) {
        toast({
          variant: "destructive",
          title: "Nome do Aparelho Necessário",
          description: "Por favor, insira um nome para o aparelho para obter uma sugestão.",
        });
        return;
      }
      const input: SuggestPowerConsumptionInput = { applianceName };
      const { powerConsumption } = await suggestPowerConsumption(input);
      const numericPower = powerConsumption.match(/\d+/)?.[0] || '0';
      handleApplianceChange(roomId, applianceId, 'power', numericPower);
    } catch (error) {
      console.error("AI suggestion failed:", error);
      toast({
        variant: "destructive",
        title: "Falha na Sugestão",
        description: "Não foi possível obter a sugestão de consumo. Por favor, tente novamente.",
      });
    } finally {
      handleApplianceChange(roomId, applianceId, 'isAiLoading', false);
    }
  };

  const handleCalculate = () => {
    setIsCalculating(true);
    setResults(null);

    const tariff = parseFloat(settings.tariff.replace(',', '.'));
    const tax = parseFloat(settings.tax.replace(',', '.'));
    const fixedFee = parseFloat(settings.fixedFee.replace(',', '.'));
    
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

    const costWithTariff = totalKwh * tariff;
    const costWithTax = costWithTariff * (1 + tax / 100);
    const totalCost = costWithTax + fixedFee;

    setTimeout(() => {
      setResults({ totalKwh, totalCost });
      setIsCalculating(false);
      const resultsElement = document.getElementById('results-section');
      if(resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start'});
      }
    }, 1000); // Simulate calculation time for animation
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <AppHeader />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <SettingsAccordion settings={settings} onSettingsChange={handleSettingsChange} />

          <div className="space-y-6">
            <AnimatePresence>
              {rooms.map(room => (
                <motion.div
                  key={room.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <RoomCard
                    room={room}
                    onApplianceChange={handleApplianceChange}
                    onAddAppliance={addAppliance}
                    onRemoveAppliance={removeAppliance}
                    onRemoveRoom={removeRoom}
                    onAiSuggest={handleAiSuggest}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <div className="flex justify-start">
            <Button variant="outline" onClick={addRoom}>
              <PlusCircle className="mr-2" />
              Adicionar Cômodo
            </Button>
          </div>

          <div className="text-center pt-4">
            <Button size="lg" onClick={handleCalculate} disabled={isCalculating} className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg transition-transform transform hover:scale-105">
              {isCalculating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Calculando...
                </>
              ) : (
                <>
                  <Calculator className="mr-2" />
                  Calcular Custo Estimado
                </>
              )}
            </Button>
          </div>
          
          <AnimatePresence>
            {results && (
              <motion.div
                id="results-section"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <ResultsDisplay results={results} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
