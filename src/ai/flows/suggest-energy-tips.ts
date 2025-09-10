'use server';

/**
 * @fileOverview A flow that suggests energy saving tips for a room.
 *
 * - suggestEnergyTips - A function that suggests energy saving tips.
 * - SuggestEnergyTipsInput - The input type for the suggestEnergyTips function.
 * - SuggestEnergyTipsOutput - The return type for the suggestEnergytips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ApplianceSchema = z.object({
  name: z.string(),
  power: z.string(),
});

const SuggestEnergyTipsInputSchema = z.object({
  roomName: z.string().describe('The name of the room.'),
  appliances: z.array(ApplianceSchema).describe('The list of appliances in the room.'),
});

export type SuggestEnergyTipsInput = z.infer<
  typeof SuggestEnergyTipsInputSchema
>;

const SuggestEnergyTipsOutputSchema = z.object({
  tips: z.string().describe('A markdown-formatted string of energy saving tips.'),
});

export type SuggestEnergyTipsOutput = z.infer<
  typeof SuggestEnergyTipsOutputSchema
>;

export async function suggestEnergyTips(
  input: SuggestEnergyTipsInput
): Promise<SuggestEnergyTipsOutput> {
  return suggestEnergyTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEnergyTipsPrompt',
  input: {schema: SuggestEnergyTipsInputSchema},
  output: {schema: SuggestEnergyTipsOutputSchema},
  prompt: `
    You are an expert in energy efficiency.
    A user wants to know how to save energy in their '{{{roomName}}}'.
    The appliances in this room are:
    {{#each appliances}}
    - {{name}} ({{power}}W)
    {{/each}}

    Please provide a short, markdown-formatted list of practical and actionable energy-saving tips specific to these appliances and this room type.
    Focus on simple behavioral changes or low-cost solutions.

    Here are some excellent examples of tips. Use these as inspiration and include them if they are relevant to the appliances in the room.

    **For Air Conditioner (found in Quarto 1):**
    - Mantenha o filtro sempre limpo para evitar esforço extra do motor.
    - Use a função "sleep" ou timer" para desligar após algumas horas de uso.
    - Sempre que possível, troque por ventilador (que gasta quase 10x menos).
    - Mantenha portas e janelas fechadas quando estiver ligado.

    **For Electric Shower (found in Banheiro):**
    - Reduza o tempo de banho de 10 minutos para 5 minutos → economia de até 50%.
    - Utilize na posição “verão” sempre que possível (reduz em até 30% o consumo).
    - Avalie modelos mais modernos de chuveiro que consomem menos energia.

    **For Refrigerator (found in Cozinha):**
    - Nunca coloque alimentos quentes diretamente dentro.
    - Verifique se a borracha da porta está vedando bem.
    - Regule a temperatura (muitas vezes ela fica mais fria do que o necessário).
    - Evite abrir a porta com frequência desnecessária.

    **For Electric Stove/Cooktop (found in Cozinha):**
    - Se for cooktop elétrico, prefira usar panela de pressão para reduzir o tempo de preparo.
    - Sempre cozinhe maior quantidade de uma vez (e congele), em vez de usar todo dia por pouco tempo.

    **For TV (found in Sala):**
    - Desligue da tomada quando não estiver usando (standby ainda consome energia).
    - Ajuste o brilho da tela para o modo econômico.

    **For Lighting (all rooms):**
    - Instalar sensores de presença em garagem e corredor externo pode reduzir desperdício.
    - Aproveite iluminação natural sempre que possível.
  `,
});


const suggestEnergyTipsFlow = ai.defineFlow(
  {
    name: 'suggestEnergyTipsFlow',
    inputSchema: SuggestEnergyTipsInputSchema,
    outputSchema: SuggestEnergyTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
