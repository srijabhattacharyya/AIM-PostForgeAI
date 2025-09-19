"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { generatePostAction } from "@/lib/actions";
import type { GenerateSocialMediaPostOutput } from "@/ai/flows/generate-social-media-post";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

import PostPreview from "./post-preview";
import HashtagList from "./hashtag-list";
import { Loader2, Sparkles, Link } from "lucide-react";

const formSchema = z.object({
  topic: z.string().min(10, { message: "Topic must be at least 10 characters." }).max(200, { message: "Topic must be 200 characters or less." }),
  primaryGoal: z.string().min(10, { message: "Primary Goal must be at least 10 characters." }).max(200, { message: "Primary Goal must be 200 characters or less." }),
  platform: z.enum(['Facebook', 'LinkedIn', 'X', 'Instagram']),
  wordCount: z.coerce.number().int({ message: "Word count must be a whole number." }).min(10, { message: "Word count must be at least 10." }).max(500, { message: "Word count must be 500 or less." }),
  url: z.union([z.string().url({ message: "Please enter a valid URL." }), z.literal('')]),
});

export default function PostCreatorForm() {
  const [generatedPost, setGeneratedPost] = useState<GenerateSocialMediaPostOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
      primaryGoal: "",
      platform: "LinkedIn",
      wordCount: 100,
      url: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedPost(null);

    const submissionData: any = { ...values };
    if (!submissionData.url) {
      delete submissionData.url;
    }

    try {
      const result = await generatePostAction(submissionData);
      if (result.error) {
        throw new Error(result.error);
      }
      setGeneratedPost(result.data);
    } catch (error) {
      toast({
        title: "Error Generating Post",
        description: error instanceof Error ? error.message : "An unknown error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
      <div className="lg:col-span-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Create Your Post</CardTitle>
            <CardDescription>Fill in the details below to generate your post.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="topic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Topic</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., The future of renewable energy"
                          className="resize-none"
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="primaryGoal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Goal</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Drive traffic to a new blog post"
                          className="resize-none"
                          rows={2}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Context URL (Optional)</FormLabel>
                      <FormControl>
                        <div className="relative">
                           <Link className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                           <Input placeholder="https://example.com/article" {...field} className="pl-9"/>
                        </div>
                      </FormControl>
                      <FormDescription>Provide a URL for additional context.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="platform"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Platform</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a platform" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Facebook">Facebook</SelectItem>
                            <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                            <SelectItem value="X">X (Twitter)</SelectItem>
                            <SelectItem value="Instagram">Instagram</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="wordCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Word Count</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="100" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full !mt-8 transition-all duration-300">
                  {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  {isLoading ? "Generating..." : "Generate Post"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-3">
        <div className="space-y-6">
          {isLoading && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-12 text-center h-full min-h-[400px] bg-card/50">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <h3 className="mt-4 text-xl font-semibold tracking-tight">Forging your post...</h3>
              <p className="mt-2 text-sm text-muted-foreground">The AI is working its magic. Please wait a moment.</p>
            </div>
          )}
          {generatedPost && !isLoading && (
            <>
              <PostPreview
                postContent={generatedPost.postContent}
                wordCount={form.getValues("wordCount")}
                platform={form.getValues("platform")}
              />
              <HashtagList hashtags={generatedPost.hashtags} />
            </>
          )}
          {!isLoading && !generatedPost && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-12 text-center h-full min-h-[400px] bg-card/50">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Sparkles className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">Your post will appear here</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Once you generate a post, the preview and hashtags will be displayed.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
