'use client';

import { ClusterResult } from '@/types';
import { CategoryCard } from '@/components/category-card';

interface AnalysisDashboardProps {
  results: ClusterResult[];
  onSelectCategory: (result: ClusterResult) => void;
}

export function AnalysisDashboard({
  results,
  onSelectCategory,
}: AnalysisDashboardProps) {
  if (results.length === 0) {
    return null;
  }

  const totalReviews = results.reduce((sum, r) => sum + r.count, 0);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Pain Point Analysis
          </h2>
          <p className="text-slate-600">
            {totalReviews} reviews clustered into {results.length} categories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {results.map((result) => (
            <CategoryCard
              key={result.category}
              result={result}
              onClick={() => onSelectCategory(result)}
            />
          ))}
        </div>

        {results.length === 7 && (
          <div className="mt-8 text-center text-sm text-slate-500">
            All 7 pain point categories detected. Click any category to generate an MVP brief.
          </div>
        )}
      </div>
    </section>
  );
}