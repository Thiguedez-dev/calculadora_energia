
"use client";

import { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { suggestPowerConsumption, type SuggestPowerConsumptionInput } from '@/ai/flows/suggest-power-consumption';
import { Calculator, PlusCircle, AlertTriangle, Loader2, LayoutGrid, List } from 'lucide-react';
import AppHeader from '@/components/conta-flex/header';
import SettingsAccordion from '@/components/conta-flex/settings-accordion';
import RoomCard from '@/components/conta-flex/room-card';
import ResultsDisplay from '@/components/conta-flex/results-display';
import RoomGrid from '@/components/conta-flex/room-grid';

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
  icon: string;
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
      id: 'room-1', name: 'Sala de TV', icon: 'Tv2', appliances: [
        { id: 'app-1-1', name: 'Luz', power: '15', hoursPerDay: '6', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-1-2', name: 'TV', power: '200', hoursPerDay: '5', daysPerMonth: '28', selected: true, isAiLoading: false },
        { id: 'app-1-3', name: 'Video Game', power: '150', hoursPerDay: '2', daysPerMonth: '15', selected: true, isAiLoading: false },
      ]
    },
    {
      id: 'room-2', name: 'Banheiro', icon: 'ShowerHead', appliances: [
        { id: 'app-2-1', name: 'Luz', power: '10', hoursPerDay: '2', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-2-2', name: 'Chuveiro Elétrico', power: '5500', hoursPerDay: '0.5', daysPerMonth: '30', selected: true, isAiLoading: false },
      ]
    },
    {
      id: 'room-3', name: 'Quarto 1', icon: 'Bed', appliances: [
        { id: 'app-3-1', name: 'Luz', power: '15', hoursPerDay: '4', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-3-2', name: 'Ar Condicionado', power: '1000', hoursPerDay: '8', daysPerMonth: '20', selected: true, isAiLoading: false },
        { id: 'app-3-3', name: 'Carregador de Celular', power: '5', hoursPerDay: '8', daysPerMonth: '30', selected: true, isAiLoading: false },
      ]
    },
    {
        id: 'room-4', name: 'Quarto 2', icon: 'Bed', appliances: [
          { id: 'app-4-1', name: 'Luz', power: '15', hoursPerDay: '4', daysPerMonth: '30', selected: true, isAiLoading: false },
          { id: 'app-4-2', name: 'Computador', power: '300', hoursPerDay: '6', daysPerMonth: '25', selected: true, isAiLoading: false },
          { id: 'app-4-3', name: 'Carregador de Celular', power: '5', hoursPerDay: '8', daysPerMonth: '30', selected: true, isAiLoading: false },
        ]
    },
    {
      id: 'room-5', name: 'Cozinha', icon: 'ChefHat', appliances: [
        { id: 'app-5-1', name: 'Luz', power: '20', hoursPerDay: '8', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-5-2', name: 'Geladeira', power: '150', hoursPerDay: '24', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-5-3', name: 'Micro-ondas', power: '1200', hoursPerDay: '0.25', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-5-4', name: 'Máquina de Lavar Louça', power: '1500', hoursPerDay: '1', daysPerMonth: '10', selected: true, isAiLoading: false },
      ]
    },
    {
      id: 'room-6', name: 'Corredor', icon: 'Home', appliances: [
         { id: 'app-6-1', name: 'Luz', power: '10', hoursPerDay: '5', daysPerMonth: '30', selected: true, isAiLoading: false },
      ]
    },
  ];


export default function Home() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [settings, setSettings] = useState<Settings>({ tariff: '0.75', tax: '0', fixedFee: '0' });
  const [results, setResults] = useState<Results | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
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
      name: `Novo Cômodo`,
      icon: 'Home',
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
    }, 1000); 
  };
  
  const MainContent = () => (
    <div className="flex-1 p-8 overflow-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Planta da Casa</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={addRoom}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Cômodo
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
            {viewMode === 'grid' ? <List /> : <LayoutGrid />}
          </Button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <RoomGrid rooms={rooms} setRooms={setRooms} onRemoveRoom={removeRoom} />
      ) : (
        <div className="space-y-6">
          <Reorder.Group axis="y" values={rooms} onReorder={setRooms} className="space-y-4">
            {rooms.map(room => (
              <Reorder.Item key={room.id} value={room} dragListener={false}>
                <RoomCard
                  room={room}
                  onApplianceChange={handleApplianceChange}
                  onAddAppliance={addAppliance}
                  onRemoveAppliance={removeAppliance}
                  onRemoveRoom={removeRoom}
                  onAiSuggest={handleAiSuggest}
                />
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
      )}
    </div>
  );

  const Sidebar = () => (
    <aside className="w-full md:w-96 bg-card p-6 border-l flex flex-col gap-8">
      <SettingsAccordion settings={settings} onSettingsChange={handleSettingsChange} />
      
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
        >
          <ResultsDisplay results={results} />
        </motion.div>
      )}
    </aside>
  );

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <AppHeader />
      <div className="flex flex-col md:flex-row" style={{ height: 'calc(100vh - 85px)'}}>
        <MainContent />
        <Sidebar />
      </div>
    </div>
  );
}

    