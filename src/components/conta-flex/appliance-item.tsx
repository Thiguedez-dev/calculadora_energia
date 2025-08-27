"use client"

import type { FC } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Wand2, X, Loader2 } from 'lucide-react';
import type { Appliance } from '@/app/page';

interface ApplianceItemProps {
  roomId: string;
  appliance: Appliance;
  onApplianceChange: (roomId: string, applianceId: string, field: keyof Appliance, value: string | boolean) => void;
  onRemoveAppliance: (roomId: string, applianceId: string) => void;
  onAiSuggest: (roomId: string, applianceId: string, applianceName: string) => Promise<void>;
}

const ApplianceItem: FC<ApplianceItemProps> = ({ roomId, appliance, onApplianceChange, onRemoveAppliance, onAiSuggest }) => {

  const handleInputChange = (field: keyof Appliance, value: string) => {
     onApplianceChange(roomId, appliance.id, field, value);
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_1fr_1fr_1fr_auto] gap-x-4 gap-y-2 items-center p-2 rounded-lg hover:bg-muted/50">
      
      <div className="flex items-center justify-start md:justify-center">
        <Checkbox
          id={`select-${appliance.id}`}
          checked={appliance.selected}
          onCheckedChange={(checked) => onApplianceChange(roomId, appliance.id, 'selected', !!checked)}
          aria-label={`Selecionar ${appliance.name}`}
        />
      </div>

      {/* Inputs with labels for mobile */}
      <div className="space-y-1 md:contents">
        <div>
            <Label htmlFor={`name-${appliance.id}`} className="text-xs text-muted-foreground md:hidden">Aparelho</Label>
            <Input
              id={`name-${appliance.id}`}
              value={appliance.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Nome do Aparelho"
            />
        </div>
        
        <div className="relative">
            <Label htmlFor={`power-${appliance.id}`} className="text-xs text-muted-foreground md:hidden">Potência (W)</Label>
            <Input
              id={`power-${appliance.id}`}
              type="text"
              value={appliance.power}
              onChange={(e) => handleInputChange('power', e.target.value)}
              placeholder="Watts"
              className="pr-10"
              disabled={appliance.isAiLoading}
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-primary"
              onClick={() => onAiSuggest(roomId, appliance.id, appliance.name)}
              disabled={appliance.isAiLoading}
              title="Sugerir Potência com IA"
            >
              {appliance.isAiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
            </Button>
        </div>

        <div>
            <Label htmlFor={`hours-${appliance.id}`} className="text-xs text-muted-foreground md:hidden">Horas/dia</Label>
            <Input
              id={`hours-${appliance.id}`}
              type="text"
              value={appliance.hoursPerDay}
              onChange={(e) => handleInputChange('hoursPerDay', e.target.value)}
              placeholder="Horas"
            />
        </div>
        
        <div>
            <Label htmlFor={`days-${appliance.id}`} className="text-xs text-muted-foreground md:hidden">Dias/mês</Label>
            <Input
              id={`days-${appliance.id}`}
              type="text"
              value={appliance.daysPerMonth}
              onChange={(e) => handleInputChange('daysPerMonth', e.target.value)}
              placeholder="Dias"
            />
        </div>
      </div>

      <div className="flex items-center justify-end md:justify-center">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onRemoveAppliance(roomId, appliance.id)}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
          title={`Remover ${appliance.name}`}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default ApplianceItem;
