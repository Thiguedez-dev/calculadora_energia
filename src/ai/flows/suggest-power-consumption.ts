// The `suggestPowerConsumption` flow suggests the typical power consumption of an appliance using an LLM.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPowerConsumptionInputSchema = z.object({
  applianceName: z.string().describe('The name of the appliance to look up the power consumption for.'),
});

export type SuggestPowerConsumptionInput = z.infer<
  typeof SuggestPowerConsumptionInputSchema
>;

const SuggestPowerConsumptionOutputSchema = z.object({
  powerConsumption: z
    .string()
    .describe('The typical power consumption of the appliance in watts.'),
});

export type SuggestPowerConsumptionOutput = z.infer<
  typeof SuggestPowerConsumptionOutputSchema
>;

export async function suggestPowerConsumption(
  input: SuggestPowerConsumptionInput
): Promise<SuggestPowerConsumptionOutput> {
  return suggestPowerConsumptionFlow(input);
}

const suggestPowerConsumptionPrompt = ai.definePrompt({
  name: 'suggestPowerConsumptionPrompt',
  input: {schema: SuggestPowerConsumptionInputSchema},
  output: {schema: SuggestPowerConsumptionOutputSchema},
  prompt: `You are a helpful assistant that can look up the typical power consumption of an appliance.

  The user will provide the name of the appliance, and you should respond with the typical power consumption of the appliance in watts.

  Appliance Name: {{{applianceName}}}
  `,
});

const suggestPowerConsumptionFlow = ai.defineFlow(
  {
    name: 'suggestPowerConsumptionFlow',
    inputSchema: SuggestPowerConsumptionInputSchema,
    outputSchema: SuggestPowerConsumptionOutputSchema,
  },
  async input => {
    const {output} = await suggestPowerConsumptionPrompt(input);
    return output!;
  }
);
