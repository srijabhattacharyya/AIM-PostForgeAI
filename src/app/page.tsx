import PostCreatorForm from '@/components/post-creator-form';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background font-body text-foreground">
      <div className="absolute top-4 right-4 md:top-6 md:right-6">
        <Link href="/about" className="text-sm text-primary hover:underline">
          About this Project
        </Link>
      </div>
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-8 md:mb-12 pt-8 md:pt-0">
          <div className="inline-flex items-center gap-3 justify-center">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-headline">
              AIM PostForgeAI
            </h1>
          </div>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Craft compelling social media posts in seconds with the power of AI.
          </p>
        </header>
        <PostCreatorForm />
      </main>
    </div>
  );
}
