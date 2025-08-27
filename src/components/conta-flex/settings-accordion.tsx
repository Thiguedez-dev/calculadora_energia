"use client"

import type { FC } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon } from 'lucide-react';
import type { Settings } from '@/app/page';

interface SettingsAccordionProps {
  settings: Settings;
  onSettingsChange: (field: keyof Settings, value: string) => void;
}

const SettingsAccordion: FC<SettingsAccordionProps> = ({ settings, onSettingsChange }) => {
  return (
    <Accordion type="single" collapsible className="w-full bg-card rounded-lg border shadow-sm" defaultValue="item-1">
      <AccordionItem value="item-1" className="border-b-0">
        <AccordionTrigger className="px-6 py-4 text-lg font-medium hover:no-underline">
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-6 w-6 text-primary" />
            Configurações da Conta
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-6 pt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="tariff">Tarifa (R$ por kWh)</Label>
              <Input
                id="tariff"
                type="text"
                value={settings.tariff}
                onChange={(e) => onSettingsChange('tariff', e.target.value)}
                placeholder="Ex: 0.45379"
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
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default SettingsAccordion;
