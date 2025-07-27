'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending the optimal time to contact a lead.
 *
 * - recommendContactTime - A function that takes lead interaction data as input and returns a recommended contact time.
 * - RecommendContactTimeInput - The input type for the recommendContactTime function.
 * - RecommendContactTimeOutput - The return type for the recommendContactTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendContactTimeInputSchema = z.object({
  pastInteractions: z
    .string()
    .describe(
      'A summary of past interactions with the lead, including dates, times, and outcomes.'
    ),
  leadData: z
    .string()
    .describe('Available data about the lead, such as industry, job title, and location.'),
});
export type RecommendContactTimeInput = z.infer<typeof RecommendContactTimeInputSchema>;

const RecommendContactTimeOutputSchema = z.object({
  recommendedContactTime: z
    .string()
    .describe(
      'The recommended time to contact the lead, including the day of the week and time of day.'
    ),
  reasoning: z
    .string()
    .describe('The reasoning behind the recommended contact time.'),
});
export type RecommendContactTimeOutput = z.infer<typeof RecommendContactTimeOutputSchema>;

export async function recommendContactTime(
  input: RecommendContactTimeInput
): Promise<RecommendContactTimeOutput> {
  return recommendContactTimeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendContactTimePrompt',
  input: {schema: RecommendContactTimeInputSchema},
  output: {schema: RecommendContactTimeOutputSchema},
  prompt: `You are an AI assistant specializing in sales and marketing optimization.

  Based on the past interactions and lead data provided, recommend the optimal time to contact the lead to maximize the chances of a successful engagement. Provide a brief reasoning for your recommendation.

  Past Interactions: {{{pastInteractions}}}
  Lead Data: {{{leadData}}}

  Consider factors such as time zone, industry conventions, and typical work schedules when making your recommendation.

  Format your response as follows:
  Recommended Contact Time: [Day of the week], [Time of day]
  Reasoning: [Explanation for the recommended time]`,
});

const recommendContactTimeFlow = ai.defineFlow(
  {
    name: 'recommendContactTimeFlow',
    inputSchema: RecommendContactTimeInputSchema,
    outputSchema: RecommendContactTimeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
