
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { suggestPowerConsumption, type SuggestPowerConsumptionInput } from '@/ai/flows/suggest-power-consumption';
import { Calculator, PlusCircle, AlertTriangle, Loader2, Bed, ChefHat, Home as HomeIcon, ShowerHead, Tv2, CarFront } from 'lucide-react';
import AppHeader from '@/components/conta-flex/header';
import SettingsAccordion from '@/components/conta-flex/settings-accordion';
import ResultsDisplay from '@/components/conta-flex/results-display';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import RoomCard from '@/components/conta-flex/room-card';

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
  gridArea: string;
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
      id: 'room-1', name: 'Quarto 1', icon: 'Bed', appliances: [
        { id: 'app-1-1', name: 'Luz', power: '15', hoursPerDay: '4', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-1-2', name: 'Ar Condicionado', power: '1000', hoursPerDay: '8', daysPerMonth: '20', selected: true, isAiLoading: false },
        { id: 'app-1-3', name: 'Carregador de Celular', power: '5', hoursPerDay: '8', daysPerMonth: '30', selected: true, isAiLoading: false },
      ], gridArea: 'quarto1'
    },
    {
      id: 'room-2', name: 'Quarto 2', icon: 'Bed', appliances: [
        { id: 'app-2-1', name: 'Luz', power: '15', hoursPerDay: '4', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-2-2', name: 'Computador', power: '300', hoursPerDay: '6', daysPerMonth: '25', selected: true, isAiLoading: false },
        { id: 'app-2-3', name: 'Carregador de Celular', power: '5', hoursPerDay: '8', daysPerMonth: '30', selected: true, isAiLoading: false },
      ], gridArea: 'quarto2'
    },
    {
      id: 'room-3', name: 'Banheiro', icon: 'ShowerHead', appliances: [
        { id: 'app-3-1', name: 'Luz', power: '10', hoursPerDay: '2', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-3-2', name: 'Chuveiro Elétrico', power: '5500', hoursPerDay: '0.5', daysPerMonth: '30', selected: true, isAiLoading: false },
      ], gridArea: 'banheiro'
    },
    {
      id: 'room-4', name: 'Cozinha', icon: 'ChefHat', appliances: [
        { id: 'app-4-1', name: 'Luz', power: '20', hoursPerDay: '8', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-4-2', name: 'Geladeira', power: '150', hoursPerDay: '24', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-4-3', name: 'Micro-ondas', power: '1200', hoursPerDay: '0.25', daysPerMonth: '30', selected: true, isAiLoading: false },
      ], gridArea: 'cozinha'
    },
    {
      id: 'room-5', name: 'Garagem', icon: 'CarFront', appliances: [
        { id: 'app-5-1', name: 'Luz', power: '15', hoursPerDay: '1', daysPerMonth: '30', selected: true, isAiLoading: false },
      ], gridArea: 'garagem'
    },
    {
      id: 'room-6', name: 'Sala', icon: 'Tv2', appliances: [
        { id: 'app-6-1', name: 'Luz', power: '15', hoursPerDay: '6', daysPerMonth: '30', selected: true, isAiLoading: false },
        { id: 'app-6-2', name: 'TV', power: '200', hoursPerDay: '5', daysPerMonth: '28', selected: true, isAiLoading: false },
        { id: 'app-6-3', name: 'Video Game', power: '150', hoursPerDay: '2', daysPerMonth: '15', selected: true, isAiLoading: false },
      ], gridArea: 'sala'
    },
    {
      id: 'room-7', name: 'Corredor Fora', icon: 'HomeIcon', appliances: [
        { id: 'app-7-1', name: 'Luz', power: '10', hoursPerDay: '5', daysPerMonth: '30', selected: true, isAiLoading: false },
      ], gridArea: 'corredorFora'
    },
    {
      id: 'room-8', name: 'Corredor', icon: 'HomeIcon', appliances: [
        { id: 'app-8-1', name: 'Luz', power: '10', hoursPerDay: '5', daysPerMonth: '30', selected: true, isAiLoading: false },
      ], gridArea: 'corredor'
    },
  ];

const iconMap: { [key: string]: React.ElementType } = {
  Bed,
  ChefHat,
  HomeIcon,
  ShowerHead,
  Tv2,
  CarFront,
};

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [settings, setSettings] = useState<Settings>({ tariff: '0.75', tax: '0', fixedFee: '0' });
  const [results, setResults] = useState<Results | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const { toast } = useToast();

  const handleSettingsChange = (field: keyof Settings, value: string) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleApplianceChange = (roomId: string, applianceId: string, field: keyof Appliance, value: string | boolean) => {
    const updateRooms = (prevRooms: Room[]) => prevRooms.map(room => {
      if (room.id === roomId) {
        const updatedAppliances = room.appliances.map(app =>
          app.id === applianceId ? { ...app, [field]: value } : app
        );
        const updatedRoom = { ...room, appliances: updatedAppliances };
        if (selectedRoom?.id === roomId) {
          setSelectedRoom(updatedRoom);
        }
        return updatedRoom;
      }
      return room;
    });
    setRooms(updateRooms);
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
    const updateRooms = (prevRooms: Room[]) => prevRooms.map(room => {
        if (room.id === roomId) {
          const updatedRoom = { ...room, appliances: [...room.appliances, newAppliance] };
          if (selectedRoom?.id === roomId) {
            setSelectedRoom(updatedRoom);
          }
          return updatedRoom;
        }
        return room;
      }
    );
     setRooms(updateRooms);
  };

  const removeAppliance = (roomId: string, applianceId: string) => {
    const updateRooms = (prevRooms: Room[]) => prevRooms.map(room => {
        if (room.id === roomId) {
            const updatedAppliances = room.appliances.filter(app => app.id !== applianceId);
            const updatedRoom = { ...room, appliances: updatedAppliances };
            if (selectedRoom?.id === roomId) {
              setSelectedRoom(updatedRoom);
            }
            return updatedRoom;
        }
        return room
    });
    setRooms(updateRooms);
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
  
  const FloorPlan = () => (
    <div className="flex-1 p-4 md:p-8 grid place-items-center">
       <Dialog onOpenChange={(open) => !open && setSelectedRoom(null)}>
        <div 
            className="grid aspect-[9/16] w-full max-w-sm grid-cols-[1fr_2fr_1fr] grid-rows-[2fr_1fr_1fr_1fr_1.5fr] gap-1"
            style={{
                gridTemplateAreas: `
                    "corredorFora quarto1 quarto1"
                    "corredorFora quarto2 corredor"
                    "corredorFora banheiro corredor"
                    "corredorFora cozinha corredor"
                    "corredorFora garagem sala"
                `
            }}
        >
            {rooms.map(room => {
                const Icon = iconMap[room.icon] || HomeIcon;
                return (
                    <DialogTrigger key={room.id} asChild>
                        <motion.button
                            style={{ gridArea: room.gridArea }}
                            className={`flex flex-col items-center justify-center rounded-lg p-2 text-center transition-all hover:bg-primary/10 border-2 border-dashed
                                ${room.gridArea.includes('corredor') ? 'bg-muted/50' : 'bg-card'}`}
                            onClick={() => setSelectedRoom(room)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Icon className="h-6 w-6 md:h-8 md:w-8 text-primary mb-1 md:mb-2" />
                            <p className="font-semibold text-xs md:text-sm">{room.name}</p>
                        </motion.button>
                    </DialogTrigger>
                )
            })}
        </div>
        <AnimatePresence>
        {selectedRoom && (
            <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Editando {selectedRoom.name}</DialogTitle>
                </DialogHeader>
                <div className="flex-1 overflow-auto -mx-6 px-6">
                    <RoomCard
                        room={selectedRoom}
                        onApplianceChange={handleApplianceChange}
                        onAddAppliance={addAppliance}
                        onRemoveAppliance={removeAppliance}
                        onRemoveRoom={() => {}} // Not used in dialog
                        onAiSuggest={handleAiSuggest}
                        isDialog={true}
                    />
                </div>
            </DialogContent>
        )}
        </AnimatePresence>
       </Dialog>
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
        <FloorPlan />
        <Sidebar />
      </div>
    </div>
  );
}
