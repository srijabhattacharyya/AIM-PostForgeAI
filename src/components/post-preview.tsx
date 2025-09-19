"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Facebook, Linkedin, Copy, Check, Instagram } from "lucide-react";

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );

type PostPreviewProps = {
  postContent: string;
  wordCount: number;
  platform: 'Facebook' | 'LinkedIn' | 'X' | 'Instagram';
};

const platformIcons: { [key in PostPreviewProps['platform']]: React.ReactNode } = {
  Facebook: <Facebook className="h-5 w-5 text-blue-600" />,
  LinkedIn: <Linkedin className="h-5 w-5 text-blue-700" />,
  X: <XIcon />,
  Instagram: <Instagram className="h-5 w-5 text-pink-500" />,
};

export default function PostPreview({ postContent, wordCount, platform }: PostPreviewProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const actualWordCount = postContent.split(/\s+/).filter(Boolean).length;

  const handleCopy = () => {
    navigator.clipboard.writeText(postContent).then(() => {
      setCopied(true);
      toast({
        title: "Post content copied!",
        description: "You can now paste it into your social media platform.",
      });
      setTimeout(() => setCopied(false), 2500);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      toast({
        title: "Copy Failed",
        description: "Could not copy text to clipboard.",
        variant: "destructive",
      });
    });
  };

  return (
    <Card className="shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2">
              {platformIcons[platform]}
              Generated Post
            </CardTitle>
            <CardDescription>
              Preview for {platform}
            </CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            <span className="ml-2 hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{postContent}</p>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">Word count: {actualWordCount} (target: {wordCount})</p>
      </CardFooter>
    </Card>
  );
}
