'use client';

import { Button } from '@/components/ui/button';
import { Layout, Search } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,transparent,black)]" />

      <div className="relative max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm text-slate-600 mb-6">
          <Layout className="w-4 h-4" />
          <span>For Indie Developers Seeking Vertical SaaS Ideas</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
          Find Vertical SaaS Opportunities
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Hidden in Customer Reviews
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-8">
          Paste customer reviews from any product. Review Miner clusters pain points into
          actionable categories and generates MVP opportunity briefs with target users, features,
          and interview questions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            onClick={() => {
              const element = document.getElementById('review-input');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Search className="w-4 h-4 mr-2" />
            Try Demo
          </Button>

          <Button variant="outline" size="lg">
            Learn More
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-center">
            <div className="text-2xl font-bold text-slate-900">7</div>
            <div className="text-sm text-slate-600">Pain Point Categories</div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 text-center">
            <div className="text-2xl font-bold text-slate-900">Auto</div>
            <div className="text-sm text-slate-600">MVP Brief Generation</div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 text-center">
            <div className="text-2xl font-bold text-slate-900">Zero</div>
            <div className="text-sm text-slate-600">Backend Required</div>
          </div>
        </div>
      </div>
    </section>
  );
}