"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Loader2 } from 'lucide-react';
import type { Room } from '@/app/page';
import type { SuggestEnergyTipsOutput } from '@/ai/flows/suggest-energy-tips';
import ReactMarkdown from 'react-markdown';

interface EnergyTipsCardProps {
  room: Room;
  onEnergyTips: (room: Room) => Promise<SuggestEnergyTipsOutput>;
}

export default function EnergyTipsCard({ room, onEnergyTips }: EnergyTipsCardProps) {
  const [tips, setTips] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateTips = async () => {
    setIsLoading(true);
    setTips(null);
    const result = await onEnergyTips(room);
    if (result) {
        setTips(result.tips);
    }
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-3">
            <Lightbulb className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg font-semibold">Dicas de Economia</CardTitle>
        </div>
        <Button onClick={handleGenerateTips} disabled={isLoading} size="sm">
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Gerar Dicas'}
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading && (
            <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )}
        {tips ? (
          <div className="prose prose-sm dark:prose-invert max-w-none">
             <ReactMarkdown>{tips}</ReactMarkdown>
          </div>
        ) : (
            !isLoading && <p className="text-sm text-muted-foreground">Clique em "Gerar Dicas" para obter sugestões de economia de energia para este cômodo com base nos aparelhos selecionados.</p>
        )}
      </CardContent>
    </Card>
  );
}
