'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating social media posts.
 *
 * - generateSocialMediaPost - A function that generates a social media post and hashtags based on a topic, platform, and word count.
 * - GenerateSocialMediaPostInput - The input type for the generateSocialMediaPost function.
 * - GenerateSocialMediaPostOutput - The return type for the generateSocialMediaPost function.
 */

import {ai} from '@/ai/genkit';
import {z, extractText} from 'genkit';

const GenerateSocialMediaPostInputSchema = z.object({
  topic: z.string().describe('The topic of the social media post.'),
  platform: z
    .enum(['Facebook', 'LinkedIn', 'X'])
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
  postContent: z.string().describe('The generated social media post content.'),
  hashtags: z.array(z.string()).describe('The generated hashtags.'),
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
    platform: GenerateSocialMediaPostInputSchema.shape.platform,
    wordCount: GenerateSocialMediaPostInputSchema.shape.wordCount,
    urlContent: z.string().optional().describe('Content extracted from the provided URL.'),
  })},
  output: {schema: GenerateSocialMediaPostOutputSchema},
  prompt: `You are an expert social media manager. Generate a social media post and relevant hashtags based on the following information:

Topic: {{{topic}}}
Platform: {{{platform}}}
Word Count: {{{wordCount}}}

{{#if urlContent}}
Use the following content from a URL as additional context:
{{{urlContent}}}
{{/if}}

Post Content:
Hashtags:`,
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
          urlContent = await extractText({url: input.url, contentType});
        }
      } catch (e) {
        console.error("Error fetching URL content: ", e);
        // Fail silently and proceed without the URL content.
      }
    }
    
    const {output} = await generateSocialMediaPostPrompt({
      topic: input.topic,
      platform: input.platform,
      wordCount: input.wordCount,
      urlContent,
    });
    return output!;
  }
);
