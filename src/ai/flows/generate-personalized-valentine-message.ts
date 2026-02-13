'use server';
/**
 * @fileOverview A Genkit flow for generating personalized Valentine's Day messages or date suggestions.
 *
 * - generatePersonalizedValentineMessage - A function that handles the generation process.
 * - GeneratePersonalizedValentineMessageInput - The input type for the function.
 * - GeneratePersonalizedValentineMessageOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedValentineMessageInputSchema = z.object({
  userName: z.string().describe('The name of the recipient, e.g., "Kavya". This name will be used to personalize the message or suggestion.'),
});
export type GeneratePersonalizedValentineMessageInput = z.infer<typeof GeneratePersonalizedValentineMessageInputSchema>;

const GeneratePersonalizedValentineMessageOutputSchema = z.object({
  type: z.enum(['message', 'dateSuggestion']).describe('The type of content generated: either a romantic message or a creative date suggestion.'),
  content: z.string().describe('The generated personalized romantic message or creative date suggestion.'),
});
export type GeneratePersonalizedValentineMessageOutput = z.infer<typeof GeneratePersonalizedValentineMessageOutputSchema>;

export async function generatePersonalizedValentineMessage(input: GeneratePersonalizedValentineMessageInput): Promise<GeneratePersonalizedValentineMessageOutput> {
  return generatePersonalizedValentineMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedValentineMessagePrompt',
  input: {schema: GeneratePersonalizedValentineMessageInputSchema},
  output: {schema: GeneratePersonalizedValentineMessageOutputSchema},
  prompt: `You are a helpful and romantic AI assistant tasked with celebrating a 'Yes' to a Valentine's Day proposal.
Your goal is to generate a unique and personalized response for {{userName}}.
The response should either be a heartfelt romantic message OR a creative, engaging date suggestion.
You decide which type of response is more fitting.

If you choose to generate a romantic message:
- Make it personal and sweet for {{userName}}.
- Express feelings of love, joy, and anticipation for a future together.

If you choose to generate a creative date suggestion:
- Suggest a unique and memorable date idea for you and {{userName}}.
- Provide a brief description of the date idea.

Respond strictly in JSON format according to the output schema.
`,
});

const generatePersonalizedValentineMessageFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedValentineMessageFlow',
    inputSchema: GeneratePersonalizedValentineMessageInputSchema,
    outputSchema: GeneratePersonalizedValentineMessageOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized Valentine message or date suggestion.');
    }
    return output;
  }
);
