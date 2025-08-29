"use client";

import React from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { Reorder, motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Bed, ChefHat, Grid, Home, ShowerHead, Tv2, WashingMachine, Trash2 } from 'lucide-react';
import type { Room } from '@/app/page';

interface RoomGridProps {
  rooms: Room[];
  setRooms: Dispatch<SetStateAction<Room[]>>;
  onRemoveRoom: (roomId: string) => void;
}

const iconMap: { [key: string]: React.ElementType } = {
  Bed,
  ChefHat,
  Grid,
  Home,
  ShowerHead,
  Tv2,
  WashingMachine,
};

const RoomGrid: React.FC<RoomGridProps> = ({ rooms, setRooms, onRemoveRoom }) => {
  
  return (
    <Reorder.Group
      axis="x"
      values={rooms}
      onReorder={setRooms}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
    >
      {rooms.map((room) => {
        const Icon = iconMap[room.icon] || Home;
        return (
          <Reorder.Item
            key={room.id}
            value={room}
            className="relative group"
            dragListener={true}
          >
            <Card className="h-36 flex flex-col items-center justify-center text-center p-4 transition-all hover:shadow-md hover:border-primary cursor-grab active:cursor-grabbing">
              <Icon className="h-8 w-8 text-primary mb-2" />
              <p className="font-semibold text-sm">{room.name}</p>
            </Card>
            <Button 
                variant="destructive" 
                size="icon" 
                className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => onRemoveRoom(room.id)}
            >
                <Trash2 className="h-4 w-4" />
            </Button>
          </Reorder.Item>
        );
      })}
    </Reorder.Group>
  );
};

export default RoomGrid;

    