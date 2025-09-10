'use server';

/**
 * @fileOverview A flow that suggests energy saving tips for a room.
 *
 * - suggestEnergyTips - A function that suggests energy saving tips.
 * - SuggestEnergyTipsInput - The input type for the suggestEnergyTips function.
 * - SuggestEnergyTipsOutput - The return type for the suggestEnergyTips function.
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

    Please provide a concise, markdown-formatted list of 2-3 practical and actionable energy-saving tips specific to these appliances and this room type.
    Focus on simple behavioral changes or low-cost solutions.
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
