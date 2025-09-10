
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import RoomCard from '@/components/conta-flex/room-card';
import type { Room, Appliance } from '@/app/page';
import { Home as HomeIcon } from 'lucide-react';
import type { SuggestEnergyTipsOutput } from '@/ai/flows/suggest-energy-tips';

interface FloorPlanProps {
    rooms: Room[];
    iconMap: { [key: string]: React.ElementType };
    onApplianceChange: (roomId: string, applianceId: string, field: keyof Appliance, value: string | boolean) => void;
    onAddAppliance: (roomId: string) => void;
    onRemoveAppliance: (roomId: string, applianceId: string) => void;
    onAiSuggest: (roomId: string, applianceId: string, applianceName: string) => Promise<void>;
    onEnergyTips: (room: Room) => Promise<SuggestEnergyTipsOutput>;
}

export default function FloorPlan({ rooms, iconMap, onApplianceChange, onAddAppliance, onRemoveAppliance, onAiSuggest, onEnergyTips }: FloorPlanProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOpenDialog = (roomId: string) => {
    setSelectedRoomId(roomId);
    setIsDialogOpen(true);
  }

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      setSelectedRoomId(null);
    }
    setIsDialogOpen(open);
  }

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  
  return (
    <div className="flex-1 p-4 md:p-8 grid place-items-center">
       <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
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
                            onClick={() => handleOpenDialog(room.id)}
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
                        onApplianceChange={onApplianceChange}
                        onAddAppliance={onAddAppliance}
                        onRemoveAppliance={onRemoveAppliance}
                        onRemoveRoom={() => {}} // Not used in dialog
                        onAiSuggest={onAiSuggest}
                        onEnergyTips={onEnergyTips}
                        isDialog={true}
                    />
                </div>
            </DialogContent>
        )}
        </AnimatePresence>
       </Dialog>
    </div>
  );
}
