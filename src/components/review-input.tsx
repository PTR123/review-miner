'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Play } from 'lucide-react';
import { SAMPLE_REVIEWS } from '@/lib/sample-data';

interface ReviewInputProps {
  onAnalyze: (reviews: string[]) => void;
  isAnalyzing: boolean;
}

export function ReviewInput({ onAnalyze, isAnalyzing }: ReviewInputProps) {
  const [reviewText, setReviewText] = useState('');

  const handleLoadSample = () => {
    setReviewText(SAMPLE_REVIEWS.join('\n\n'));
  };

  const handleAnalyze = () => {
    const reviews = reviewText
      .split(/\n\n+/)
      .filter((text) => text.trim().length > 0);
    onAnalyze(reviews);
  };

  const reviewCount = reviewText
    .split(/\n\n+/)
    .filter((text) => text.trim().length > 0).length;

  return (
    <section id="review-input" className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Paste Customer Reviews
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Paste reviews from G2, Capterra, Twitter, or any customer feedback source.
              Separate reviews with double line breaks.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Paste customer reviews here (separate each review with a blank line)..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              className="min-h-[200px] font-mono text-sm"
              disabled={isAnalyzing}
            />

            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                {reviewCount} reviews detected
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleLoadSample}
                  disabled={isAnalyzing}
                >
                  Load Sample Reviews
                </Button>

                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || reviewCount === 0}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isAnalyzing ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Analyze Reviews
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}