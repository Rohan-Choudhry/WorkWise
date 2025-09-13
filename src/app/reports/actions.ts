"use server";

import { generateMonthlyReportSummary } from "@/ai/flows/generate-monthly-report-summary";
import { z } from "zod";

const formSchema = z.object({
  month: z.string(),
  year: z.string(),
  attendanceSummary: z.string(),
  workingHoursSummary: z.string(),
  taskCompletionRatio: z.string().transform(v => parseFloat(v)),
});

export async function generateSummaryAction(formData: FormData) {
  try {
    const parsedData = formSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!parsedData.success) {
      return { error: "Invalid form data provided." };
    }

    const result = await generateMonthlyReportSummary(parsedData.data);
    return { summary: result.summary };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate summary. Please try again." };
  }
}
