
"use client"

import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, Bed, ChefHat, Grid, Home as HomeIcon, ShowerHead, Tv2, CarFront } from 'lucide-react';
import type { Room } from '@/app/page';
import ApplianceItem from './appliance-item';
import { cn } from '@/lib/utils';
import EnergyTipsCard from './energy-tips-card';
import type { SuggestEnergyTipsOutput } from '@/ai/flows/suggest-energy-tips';
import { Separator } from '../ui/separator';

interface RoomCardProps {
  room: Room;
  onApplianceChange: (roomId: string, applianceId: string, field: keyof Room['appliances'][0], value: string | boolean) => void;
  onAddAppliance: (roomId: string) => void;
  onRemoveAppliance: (roomId: string, applianceId: string) => void;
  onRemoveRoom: (roomId: string) => void;
  onAiSuggest: (roomId: string, applianceId: string, applianceName: string) => Promise<void>;
  onEnergyTips: (room: Room) => Promise<SuggestEnergyTipsOutput>;
  isDialog?: boolean;
}

const iconMap: { [key: string]: React.ElementType } = {
  Bed,
  ChefHat,
  Grid,
  HomeIcon,
  ShowerHead,
  Tv2,
  CarFront,
};

const RoomCard: FC<RoomCardProps> = ({ room, onApplianceChange, onAddAppliance, onRemoveAppliance, onRemoveRoom, onAiSuggest, onEnergyTips, isDialog = false }) => {
  const Icon = iconMap[room.icon] || HomeIcon;

  const toggleSelectAll = () => {
    const allSelected = room.appliances.every(app => app.selected);
    room.appliances.forEach(app => {
        onApplianceChange(room.id, app.id, 'selected', !allSelected);
    });
  };

  const cardProps = {
    className: cn(isDialog ? 'border-none shadow-none' : '')
  }

  const cardContentProps = {
    className: cn(isDialog ? 'p-0' : '')
  }

  return (
    <div className="space-y-6">
        <Card {...cardProps}>
        {!isDialog && (
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-primary" />
                <CardTitle className="text-xl font-semibold">{room.name}</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => onRemoveRoom(room.id)} className="text-destructive">
                    <Trash2 className="h-5 w-5" />
                    <span className="sr-only">Remover Cômodo</span>
                    </Button>
                </div>
            </CardHeader>
        )}
        <CardContent {...cardContentProps}>
            <div className="space-y-4">
            {room.appliances.length > 0 && (
                <div className="hidden md:grid md:grid-cols-[auto_1fr_1fr_1fr_1fr_auto] gap-4 items-center text-sm font-medium text-muted-foreground px-4">
                    <div></div>
                    <Label>Aparelho</Label>
                    <Label>Potência (W)</Label>
                    <Label>Horas/dia</Label>
                    <Label>Dias/mês</Label>
                    <div></div>
                </div>
            )}
                {room.appliances.map(appliance => (
                <ApplianceItem
                    key={appliance.id}
                    roomId={room.id}
                    appliance={appliance}
                    onApplianceChange={onApplianceChange}
                    onRemoveAppliance={onRemoveAppliance}
                    onAiSuggest={onAiSuggest}
                />
                ))}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-start">
            <Button variant="outline" onClick={() => onAddAppliance(room.id)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Adicionar Aparelho
            </Button>
            {room.appliances.length > 0 && (
                <Button variant="ghost" onClick={toggleSelectAll}>
                    {room.appliances.every(app => app.selected) ? 'Desmarcar Todos' : 'Marcar Todos'}
                </Button>
            )}
            </div>
        </CardContent>
        </Card>
        
        {isDialog && (
            <>
                <Separator />
                <EnergyTipsCard room={room} onEnergyTips={onEnergyTips} />
            </>
        )}
  </div>
  );
};

export default RoomCard;
