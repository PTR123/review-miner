'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/hero-section';
import { ReviewInput } from '@/components/review-input';
import { AnalysisDashboard } from '@/components/analysis-dashboard';
import { MVPBrief } from '@/components/mvp-brief';
import { EmailCapture } from '@/components/email-capture';
import { clusterReviews } from '@/lib/clustering';
import { generateMVPBrief } from '@/lib/brief-generator';
import { ClusterResult, MVPBrief as MVPBriefType } from '@/types';
import { Footer } from '@/components/footer';

export default function Home() {
  const [clusterResults, setClusterResults] = useState<ClusterResult[]>([]);
  const [brief, setBrief] = useState<MVPBriefType | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ClusterResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (reviews: string[]) => {
    setIsAnalyzing(true);
    setBrief(null);
    setSelectedCategory(null);

    // Simulate brief async processing for UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    const results = clusterReviews(reviews);
    setClusterResults(results);

    if (results.length > 0) {
      const mvpBrief = generateMVPBrief(results);
      setBrief(mvpBrief);
      setSelectedCategory(results[0]);
    }

    setIsAnalyzing(false);
  };

  const handleSelectCategory = (result: ClusterResult) => {
    setSelectedCategory(result);

    // Regenerate brief focused on selected category
    const focusedResults = [
      result,
      ...clusterResults.filter((r) => r.category !== result.category),
    ];
    const newBrief = generateMVPBrief(focusedResults);
    setBrief(newBrief);

    // Scroll to brief
    setTimeout(() => {
      const element = document.querySelector('#mvp-brief');
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <main className="min-h-screen">
      <HeroSection />

      <ReviewInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

      {clusterResults.length > 0 && (
        <AnalysisDashboard
          results={clusterResults}
          onSelectCategory={handleSelectCategory}
        />
      )}

      {brief && (
        <div id="mvp-brief">
          <MVPBrief brief={brief} selectedCategory={selectedCategory} />
        </div>
      )}

      <EmailCapture />

      <Footer />
    </main>
  );
}