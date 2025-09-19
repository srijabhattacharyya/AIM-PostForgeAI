"use client";

import { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Copy, Check, Hash } from "lucide-react";

type HashtagListProps = {
  hashtags: string[];
};

export default function HashtagList({ hashtags }: HashtagListProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  if (!hashtags || hashtags.length === 0) {
    return null;
  }
  
  const hashtagsText = hashtags.map(h => `#${h}`).join(' ');

  const handleCopy = () => {
    navigator.clipboard.writeText(hashtagsText).then(() => {
      setCopied(true);
      toast({
        title: "Hashtags copied!",
        description: "All suggested hashtags have been copied to your clipboard.",
      });
      setTimeout(() => setCopied(false), 2500);
    }).catch(err => {
      console.error('Failed to copy hashtags: ', err);
      toast({
        title: "Copy Failed",
        description: "Could not copy hashtags to clipboard.",
        variant: "destructive",
      });
    });
  };

  return (
    <Card className="shadow-lg animate-in fade-in-0 zoom-in-95 duration-500 delay-100">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Hash className="h-5 w-5" />
              Suggested Hashtags
            </CardTitle>
            <CardDescription>Click a badge to copy (coming soon) or copy all.</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            <span className="ml-2 hidden sm:inline">{copied ? "Copied!" : "Copy All"}</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {hashtags.map((tag, index) => (
            <Badge key={index} variant="secondary" className="cursor-pointer hover:bg-primary/10 transition-colors">
              #{tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
