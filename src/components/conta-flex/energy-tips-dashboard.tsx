
"use client";

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Lightbulb, Loader2 } from 'lucide-react';
import type { Room } from '@/app/page';
import type { SuggestEnergyTipsOutput } from '@/ai/flows/suggest-energy-tips';

interface EnergyTipsDashboardProps {
  rooms: Room[];
  onEnergyTips: (room: Room) => Promise<SuggestEnergyTipsOutput>;
}

interface TipState {
  isLoading: boolean;
  content: string | null;
}

export default function EnergyTipsDashboard({ rooms, onEnergyTips }: EnergyTipsDashboardProps) {
  const [tips, setTips] = useState<Record<string, TipState>>({});

  const handleGenerateTips = async (room: Room) => {
    setTips(prev => ({ ...prev, [room.id]: { isLoading: true, content: null } }));
    const result = await onEnergyTips(room);
    if (result) {
        setTips(prev => ({ ...prev, [room.id]: { isLoading: false, content: result.tips } }));
    } else {
        setTips(prev => ({ ...prev, [room.id]: { isLoading: false, content: 'Falha ao gerar dicas.' } }));
    }
  };

  const selectedAppliancesByRoom = (room: Room) => room.appliances.filter(a => a.selected).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg font-semibold">
          <Lightbulb className="h-5 w-5 text-primary" />
          Dicas de Economia por Cômodo
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {rooms.map(room => {
            const tipState = tips[room.id] || { isLoading: false, content: null };
            const hasSelectedAppliances = selectedAppliancesByRoom(room) > 0;

            return (
              <AccordionItem value={room.id} key={room.id}>
                <AccordionTrigger>{room.name}</AccordionTrigger>
                <AccordionContent className="space-y-4">
                  {tipState.isLoading && (
                    <div className="flex items-center justify-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    </div>
                  )}
                  {tipState.content ? (
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <ReactMarkdown>{tipState.content}</ReactMarkdown>
                    </div>
                  ) : (
                    !tipState.isLoading && <p className="text-sm text-muted-foreground">Clique para gerar dicas para este cômodo com base nos aparelhos selecionados.</p>
                  )}
                  
                  <Button 
                    onClick={() => handleGenerateTips(room)} 
                    disabled={tipState.isLoading || !hasSelectedAppliances} 
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    {tipState.isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : (tipState.content ? 'Gerar Novamente' : 'Gerar Dicas')}
                  </Button>
                  {!hasSelectedAppliances && <p className="text-xs text-destructive-foreground bg-destructive/80 p-2 rounded-md mt-2">Selecione ao menos um aparelho neste cômodo para gerar dicas.</p>}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
}
