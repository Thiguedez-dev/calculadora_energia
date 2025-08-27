"use client"

import type { FC } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, Lightbulb, Snowflake, Wind, ShowerHead, Refrigerator, Microwave, Tv2, Flame } from 'lucide-react';
import type { Room } from '@/app/page';
import ApplianceItem from './appliance-item';

interface RoomCardProps {
  room: Room;
  onApplianceChange: (roomId: string, applianceId: string, field: keyof Room['appliances'][0], value: string | boolean) => void;
  onAddAppliance: (roomId: string) => void;
  onRemoveAppliance: (roomId: string, applianceId: string) => void;
  onRemoveRoom: (roomId: string) => void;
  onAiSuggest: (roomId: string, applianceId: string, applianceName: string) => Promise<void>;
}

const getRoomIcon = (roomName: string) => {
  const name = roomName.toLowerCase();
  if (name.includes('quarto')) return <Snowflake className="h-5 w-5 text-primary" />;
  if (name.includes('sala')) return <Tv2 className="h-5 w-5 text-primary" />;
  if (name.includes('cozinha')) return <Refrigerator className="h-5 w-5 text-primary" />;
  if (name.includes('banheiro')) return <ShowerHead className="h-5 w-5 text-primary" />;
  return <Lightbulb className="h-5 w-5 text-primary" />;
};


const RoomCard: FC<RoomCardProps> = ({ room, onApplianceChange, onAddAppliance, onRemoveAppliance, onRemoveRoom, onAiSuggest }) => {
  
  const toggleSelectAll = () => {
    const allSelected = room.appliances.every(app => app.selected);
    room.appliances.forEach(app => {
        onApplianceChange(room.id, app.id, 'selected', !allSelected);
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          {getRoomIcon(room.name)}
          <CardTitle className="text-xl font-semibold">{room.name}</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={() => onRemoveRoom(room.id)}>
          <Trash2 className="h-5 w-5 text-destructive" />
          <span className="sr-only">Remover Cômodo</span>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="hidden md:grid md:grid-cols-[auto_1fr_1fr_1fr_1fr_auto] gap-4 items-center text-sm font-medium text-muted-foreground px-4">
            <div></div>
            <Label>Aparelho</Label>
            <Label>Potência (W)</Label>
            <Label>Horas/dia</Label>
            <Label>Dias/mês</Label>
            <div></div>
          </div>
          <AnimatePresence>
            {room.appliances.map(appliance => (
              <motion.div
                key={appliance.id}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 50, transition: { duration: 0.2 } }}
              >
                <ApplianceItem
                  key={appliance.id}
                  roomId={room.id}
                  appliance={appliance}
                  onApplianceChange={onApplianceChange}
                  onRemoveAppliance={onRemoveAppliance}
                  onAiSuggest={onAiSuggest}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-start">
          <Button variant="outline" onClick={() => onAddAppliance(room.id)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Aparelho
          </Button>
           <Button variant="ghost" onClick={toggleSelectAll}>
            {room.appliances.every(app => app.selected) ? 'Desmarcar Todos' : 'Marcar Todos'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RoomCard;