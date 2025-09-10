
"use client";

import ReactMarkdown from 'react-markdown';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Lightbulb } from 'lucide-react';
import type { Room } from '@/app/page';

const tipsByRoom: Record<string, string> = {
    'Quarto 1': `
**Ar Condicionado:**
- Mantenha o filtro sempre limpo para evitar esforço extra do motor.
- Use a função "sleep" ou timer" para desligar após algumas horas de uso.
- Sempre que possível, troque por ventilador (que gasta quase 10x menos).
- Mantenha portas e janelas fechadas quando estiver ligado.
    `,
    'Quarto 2': `
**Ventilador:**
- Limpe as hélices regularmente → poeira acumulada reduz a eficiência.
- Posicione o ventilador próximo a janelas ou portas para melhorar a circulação de ar.
- Use em conjunto com cortinas ou persianas fechadas durante o dia para manter o quarto mais fresco.
    `,
    'Banheiro': `
**Chuveiro Elétrico:**
- Reduza o tempo de banho de 10 minutos para 5 minutos → economia de até 50%.
- Utilize na posição “verão” sempre que possível (reduz em até 30% o consumo).
- Avalie modelos mais modernos de chuveiro que consomem menos energia.
    `,
    'Cozinha': `
**Geladeira:**
- Nunca coloque alimentos quentes diretamente dentro.
- Verifique se a borracha da porta está vedando bem.
- Regule a temperatura (muitas vezes ela fica mais fria do que o necessário).
- Evite abrir a porta com frequência desnecessária.

**Fogão Elétrico:**
- Se for cooktop elétrico, prefira usar panela de pressão para reduzir o tempo de preparo.
- Sempre cozinhe maior quantidade de uma vez (e congele), em vez de usar todo dia por pouco tempo.
    `,
    'Sala': `
**TV:**
- Desligue da tomada quando não estiver usando (standby ainda consome energia).
- Ajuste o brilho da tela para o modo econômico.
    `,
    'Iluminação': `
**Iluminação (todos os cômodos):**
- Instalar sensores de presença em garagem e corredor externo pode reduzir desperdício.
- Aproveite iluminação natural sempre que possível.
    `
};


interface EnergyTipsDashboardProps {
  rooms: Room[];
}

export default function EnergyTipsDashboard({ rooms }: EnergyTipsDashboardProps) {

  const allTips = { ...tipsByRoom };
  const roomNames = rooms.map(r => r.name);
  const relevantTips = Object.keys(allTips).filter(key => roomNames.includes(key) || key === 'Iluminação');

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
          {relevantTips.map(tipKey => (
            <AccordionItem value={tipKey} key={tipKey}>
                <AccordionTrigger>{tipKey}</AccordionTrigger>
                <AccordionContent className="space-y-4">
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <ReactMarkdown>{allTips[tipKey]}</ReactMarkdown>
                    </div>
                </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
