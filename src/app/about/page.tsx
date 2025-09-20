import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-3xl font-bold tracking-tight">About PostForgeAI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-foreground">Words From the Author</h2>
                <p>
                  Nonprofits and small organizations often struggle to maintain a strong social media presence due to limited staff, tight budgets, and the constant demand for fresh, engaging content. Crafting platform-specific posts, adding the right hashtags, and choosing the right tone requires both time and expertise—resources many NGOs lack. This results in irregular posting, low engagement, and missed opportunities to connect with supporters.
                </p>
                <p>
                  An AI-powered content studio bridges this gap by auto-generating posts, adapting tone and format for each platform, suggesting visuals and hashtags, and even predicting engagement. Associated Initiative for Mankind Foundation can leverage this app to create impactful social media posts. I have developed this beta version specifically for my foundation, with the vision to evolve it from a simple copy generator into a full-scale AI-powered social media content studio.
                </p>
                <p className="text-right font-semibold text-foreground mt-4">
                  - Srija Bhattacharyya <br />
                  KIIT University
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t">
                <h3 className="text-xl font-semibold text-foreground">Tech Stack Used</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Frontend: Next.js 15+, Tailwind CSS</li>
                  <li>Backend: Firebase (Authentication, Firestore, Cloud Functions)</li>
                  <li>AI Integration: Gemini API</li>
                  <li>Analytics: Firebase Analytics or PostHog (to improve user experience)</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
