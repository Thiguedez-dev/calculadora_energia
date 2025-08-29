
"use client"

import type { FC } from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Settings } from '@/app/page';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface SettingsAccordionProps {
  settings: Settings;
  onSettingsChange: (field: keyof Settings, value: string) => void;
}

const SettingsAccordion: FC<SettingsAccordionProps> = ({ settings, onSettingsChange }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Configurações da Tarifa</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="tariff">Tarifa Base (R$/kWh)</Label>
          <Input
            id="tariff"
            type="text"
            value={settings.tariff}
            onChange={(e) => onSettingsChange('tariff', e.target.value)}
            placeholder="Ex: 0.75"
          />
        </div>
        <div className="space-y-2">
            <Label htmlFor="bandeira">Bandeira Tarifária</Label>
            <Select 
              value={settings.tariffFlag} 
              onValueChange={(value) => onSettingsChange('tariffFlag', value)}
            >
                <SelectTrigger id="bandeira">
                    <SelectValue placeholder="Selecione a bandeira" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="verde">Bandeira Verde</SelectItem>
                    <SelectItem value="amarela">Bandeira Amarela</SelectItem>
                    <SelectItem value="vermelha1">Bandeira Vermelha Patamar 1</SelectItem>
                    <SelectItem value="vermelha2">Bandeira Vermelha Patamar 2</SelectItem>
                    <SelectItem value="escassez_hidrica">Bandeira Escassez Hídrica</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>
       <div className="space-y-2">
          <Label htmlFor="fixedFee">Taxa Fixa (R$)</Label>
          <Input
            id="fixedFee"
            type="text"
            value={settings.fixedFee}
            onChange={(e) => onSettingsChange('fixedFee', e.target.value)}
            placeholder="Ex: 15.50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="tax">Impostos (%)</Label>
          <Input
            id="tax"
            type="text"
            value={settings.tax}
            onChange={(e) => onSettingsChange('tax', e.target.value)}
            placeholder="Ex: 14"
          />
        </div>
    </div>
  );
};

export default SettingsAccordion;

    