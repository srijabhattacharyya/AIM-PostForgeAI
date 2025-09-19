"use server";

import { generateSocialMediaPost, GenerateSocialMediaPostInput, GenerateSocialMediaPostOutput } from "@/ai/flows/generate-social-media-post";
import { z } from "zod";

const formSchema = z.object({
  topic: z.string(),
  primaryGoal: z.string(),
  platform: z.enum(['Facebook', 'LinkedIn', 'X', 'Instagram']),
  wordCount: z.number(),
  url: z.string().url().optional(),
});

type FormState = {
  data: GenerateSocialMediaPostOutput | null;
  error: string | null;
};

export async function generatePostAction(
  input: GenerateSocialMediaPostInput
): Promise<FormState> {
  const validation = formSchema.safeParse(input);
  if (!validation.success) {
    return { data: null, error: "Invalid input." };
  }
  
  try {
    const output = await generateSocialMediaPost(validation.data);
    return { data: output, error: null };
  } catch (error) {
    console.error("Error generating social media post:", error);
    if (error instanceof Error) {
        return { data: null, error: error.message };
    }
    return { data: null, error: "Failed to generate post. Please try again." };
  }
}
