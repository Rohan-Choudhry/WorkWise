'use server';

/**
 * @fileOverview Generates a summary of key monthly statistics for management review.
 *
 * - generateMonthlyReportSummary - A function that generates the monthly report summary.
 * - GenerateMonthlyReportSummaryInput - The input type for the generateMonthlyReportSummary function.
 * - GenerateMonthlyReportSummaryOutput - The return type for the generateMonthlyReportSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMonthlyReportSummaryInputSchema = z.object({
  month: z.string().describe('The month for which to generate the report summary.'),
  year: z.string().describe('The year for which to generate the report summary.'),
  attendanceSummary: z.string().describe('A summary of attendance for the month.'),
  workingHoursSummary: z.string().describe('A summary of working hours for the month.'),
  taskCompletionRatio: z.number().describe('The ratio of completed tasks for the month (0 to 1).'),
});
export type GenerateMonthlyReportSummaryInput = z.infer<
  typeof GenerateMonthlyReportSummaryInputSchema
>;

const GenerateMonthlyReportSummaryOutputSchema = z.object({
  summary: z.string().describe('A brief summary of the key monthly statistics.'),
});
export type GenerateMonthlyReportSummaryOutput = z.infer<
  typeof GenerateMonthlyReportSummaryOutputSchema
>;

export async function generateMonthlyReportSummary(
  input: GenerateMonthlyReportSummaryInput
): Promise<GenerateMonthlyReportSummaryOutput> {
  return generateMonthlyReportSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMonthlyReportSummaryPrompt',
  input: {schema: GenerateMonthlyReportSummaryInputSchema},
  output: {schema: GenerateMonthlyReportSummaryOutputSchema},
  prompt: `You are an AI assistant that generates monthly report summaries for management review.

  You will be provided with the month, year, attendance summary, working hours summary, and task completion ratio.
  Your goal is to generate a brief summary of the key statistics for the given month and year.

  Month: {{{month}}}
  Year: {{{year}}}
  Attendance Summary: {{{attendanceSummary}}}
  Working Hours Summary: {{{workingHoursSummary}}}
  Task Completion Ratio: {{{taskCompletionRatio}}}

  Summary:`,
});

const generateMonthlyReportSummaryFlow = ai.defineFlow(
  {
    name: 'generateMonthlyReportSummaryFlow',
    inputSchema: GenerateMonthlyReportSummaryInputSchema,
    outputSchema: GenerateMonthlyReportSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
