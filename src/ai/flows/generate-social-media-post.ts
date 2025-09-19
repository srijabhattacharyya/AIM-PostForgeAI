'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating social media posts.
 *
 * - generateSocialMediaPost - A function that generates a social media post and hashtags based on a topic, platform, and word count.
 * - GenerateSocialMediaPostInput - The input type for the generateSocialMediaPost function.
 * - GenerateSocialMediaPostOutput - The return type for the generateSocialMediaPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { googleAI } from '@genkit-ai/googleai';

const GenerateSocialMediaPostInputSchema = z.object({
  topic: z.string().describe('The topic of the social media post.'),
  primaryGoal: z.string().describe('The primary goal of the social media post.'),
  platform: z
    .enum(['Facebook', 'LinkedIn', 'X', 'Instagram'])
    .describe('The social media platform for the post.'),
  wordCount: z
    .number()
    .int()
    .positive()
    .describe('The desired word count for the post.'),
  url: z.string().url().optional().describe('An optional URL to fetch content from for context.'),
});
export type GenerateSocialMediaPostInput = z.infer<
  typeof GenerateSocialMediaPostInputSchema
>;

const GenerateSocialMediaPostOutputSchema = z.object({
  platform: z.string().describe('The name of the platform the post was created for (e.g., "LinkedIn").'),
  postContent: z.string().describe('A string containing the full body of the generated social media post.'),
  hashtags: z.array(z.string()).describe('An array of strings, where each string is a hashtag.'),
  wordCount: z.number().int().describe('The actual word count of the generated post.'),
});
export type GenerateSocialMediaPostOutput = z.infer<
  typeof GenerateSocialMediaPostOutputSchema
>;

export async function generateSocialMediaPost(
  input: GenerateSocialMediaPostInput
): Promise<GenerateSocialMediaPostOutput> {
  return generateSocialMediaPostFlow(input);
}

const generateSocialMediaPostPrompt = ai.definePrompt({
  name: 'generateSocialMediaPostPrompt',
  input: {schema: z.object({
    topic: GenerateSocialMediaPostInputSchema.shape.topic,
    primaryGoal: GenerateSocialMediaPostInputSchema.shape.primaryGoal,
    platform: GenerateSocialMediaPostInputSchema.shape.platform,
    wordCount: GenerateSocialMediaPostInputSchema.shape.wordCount,
    urlContent: z.string().optional().describe('Content extracted from the provided URL.'),
  })},
  output: {schema: GenerateSocialMediaPostOutputSchema},
  prompt: `You are a professional social media content specialist. Your task is to create a compelling social media post and a list of relevant hashtags based on a user's input. The post must be optimized for a specific platform and adhere to a strict word count.

**Input Data:**
- **Topic:** {{{topic}}}
- **Primary Goal:** {{{primaryGoal}}}
- **Platform:** {{{platform}}}
- **Word Count:** {{{wordCount}}}
{{#if urlContent}}
- **Context from URL:** {{{urlContent}}}
{{/if}}

**Instructions:**

Based on the provided input data, perform the following tasks and format your final response as a single, valid JSON object.

1.  **Generate a Social Media Post:**
    *   Create a post that is concise, engaging, and directly related to the \`Topic\`.
    *   Ensure the post's length is within the requested \`Word Count\`.
    *   The tone should be professional and informative for LinkedIn, and more conversational and community-oriented for Facebook. For X, it should be very concise and punchy. For **Instagram**, the tone should be visually descriptive, inspiring, and may include emojis. The call-to-action should encourage engagement (e.g., asking a question, prompting users to tag a friend).
    *   For LinkedIn, incorporate a hook at the beginning and a call-to-action that aligns with the \`Primary Goal\`.
    *   For Facebook, use a more personal and direct tone, and a clear call-to-action that aligns with the \`Primary Goal\`.

2.  **Generate Relevant Hashtags:**
    *   Create a list of 5 to 7 relevant hashtags.
    *   For **LinkedIn**, the hashtags should be specific, niche-focused, and professional, and should support the \`Primary Goal\` (e.g., #techforgood, #socialimpact).
    *   For **Facebook**, the hashtags can be broader and more community-oriented, and should also support the \`Primary Goal\` (e.g., #NGO, #CommunitySupport).
    *   For **X**, hashtags should be a mix of broad and specific, and trendy if applicable.
    *   For **Instagram**, use a mix of popular, niche, and branded hashtags.

**Output Format:**

The output must be a single, valid JSON object with the following keys:
-   \`platform\`: The name of the platform the post was created for (e.g., "LinkedIn").
-   \`postContent\`: A string containing the full body of the generated social media post.
-   \`hashtags\`: An array of strings, where each string is a hashtag (without the # symbol).
-   \`wordCount\`: The actual word count of the generated post.`,
});

const generateSocialMediaPostFlow = ai.defineFlow(
  {
    name: 'generateSocialMediaPostFlow',
    inputSchema: GenerateSocialMediaPostInputSchema,
    outputSchema: GenerateSocialMediaPostOutputSchema,
  },
  async input => {
    let urlContent: string | undefined = undefined;
    if (input.url) {
      try {
        const response = await fetch(input.url);
        if (response.ok) {
          const contentType = response.headers.get('content-type') || 'text/plain';
          urlContent = await googleAI.extractText({url: input.url, contentType});
        }
      } catch (e) {
        console.error("Error fetching URL content: ", e);
        // Fail silently and proceed without the URL content.
      }
    }
    
    const {output} = await generateSocialMediaPostPrompt({
      topic: input.topic,
      primaryGoal: input.primaryGoal,
      platform: input.platform,
      wordCount: input.wordCount,
      urlContent,
    });
    return output!;
  }
);
