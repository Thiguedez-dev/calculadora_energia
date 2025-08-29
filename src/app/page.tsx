
"use client";

import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { suggestPowerConsumption, type SuggestPowerConsumptionInput } from '@/ai/flows/suggest-power-consumption';
import { Bed, ChefHat, Home as HomeIcon, ShowerHead, Tv2, CarFront } from 'lucide-react';
import AppHeader from '@/components/conta-flex/header';
import FloorPlan from '@/components/conta-flex/floor-plan';
import Sidebar from '@/components/conta-flex/sidebar';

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

export type TariffFlag = 'verde' | 'amarela' | 'vermelha1' | 'vermelha2' | 'escassez_hidrica';

export interface Settings {
  tariff: string;
  tax: string;
  fixedFee: string;
  tariffFlag: TariffFlag;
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

export const iconMap: { [key: string]: React.ElementType } = {
  Bed,
  ChefHat,
  HomeIcon,
  ShowerHead,
  Tv2,
  CarFront,
};

export const tariffFlagValues: Record<TariffFlag, number> = {
    verde: 0.75, // Assuming a base for green, can be adjusted
    amarela: 0.01897,
    vermelha1: 0.04869,
    vermelha2: 0.07694,
    escassez_hidrica: 0.14200
};

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [settings, setSettings] = useState<Settings>({ tariff: '0.75', tax: '0', fixedFee: '0', tariffFlag: 'verde' });
  const [results, setResults] = useState<Results | null>(null);
  
  const { toast } = useToast();

  const handleSettingsChange = (field: keyof Settings, value: string) => {
    if (field === 'tariffFlag') {
      const newFlag = value as TariffFlag;
      const newTariff = (tariffFlagValues[newFlag] || 0).toString().replace('.', ',');
      setSettings(prev => ({ ...prev, tariffFlag: newFlag, tariff: newTariff }));
    } else {
      setSettings(prev => ({ ...prev, [field]: value }));
    }
  };
  

  const handleApplianceChange = (roomId: string, applianceId: string, field: keyof Appliance, value: string | boolean) => {
    setRooms(prevRooms => prevRooms.map(room => {
      if (room.id === roomId) {
        const updatedAppliances = room.appliances.map(app =>
          app.id === applianceId ? { ...app, [field]: value } : app
        );
        return { ...room, appliances: updatedAppliances };
      }
      return room;
    }));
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
     setRooms(prevRooms => prevRooms.map(room => {
        if (room.id === roomId) {
          return { ...room, appliances: [...room.appliances, newAppliance] };
        }
        return room;
      }
    ));
  };

  const removeAppliance = (roomId: string, applianceId: string) => {
    setRooms(prevRooms => prevRooms.map(room => {
        if (room.id === roomId) {
            const updatedAppliances = room.appliances.filter(app => app.id !== applianceId);
            return { ...room, appliances: updatedAppliances };
        }
        return room
    }));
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

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <AppHeader />
      <div className="flex flex-col md:flex-row" style={{ height: 'calc(100vh - 85px)'}}>
        <FloorPlan 
          rooms={rooms}
          iconMap={iconMap}
          onApplianceChange={handleApplianceChange}
          onAddAppliance={addAppliance}
          onRemoveAppliance={removeAppliance}
          onAiSuggest={handleAiSuggest}
        />
        <Sidebar 
          settings={settings}
          onSettingsChange={handleSettingsChange}
          results={results}
          setResults={setResults}
          rooms={rooms}
          tariffFlagValues={tariffFlagValues}
        />
      </div>
    </div>
  );
}
