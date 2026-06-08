'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ClusterResult } from '@/types';
import { getCategoryConfig } from '@/lib/clustering';
import {
  Layout,
  BarChart,
  DollarSign,
  ArrowRight,
  Headphones,
  Link,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const CATEGORY_COLORS = {
  'ui-ux': 'border-red-500 bg-red-50',
  'reporting': 'border-blue-500 bg-blue-50',
  'pricing': 'border-green-500 bg-green-50',
  'migration': 'border-purple-500 bg-purple-50',
  'support': 'border-orange-500 bg-orange-50',
  'integrations': 'border-cyan-500 bg-cyan-50',
  'reliability': 'border-red-500 bg-red-50',
};

const CATEGORY_ICONS = {
  Layout: Layout,
  BarChart: BarChart,
  DollarSign: DollarSign,
  ArrowRight: ArrowRight,
  Headphones: Headphones,
  Link: Link,
  AlertTriangle: AlertTriangle,
};

interface CategoryCardProps {
  result: ClusterResult;
  onClick: () => void;
}

export function CategoryCard({ result, onClick }: CategoryCardProps) {
  const config = getCategoryConfig(result.category);
  const IconComponent = CATEGORY_ICONS[config?.icon as keyof typeof CATEGORY_ICONS] || Layout;

  const representativeReviews = result.reviews.slice(0, 3);

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-lg border-2',
        CATEGORY_COLORS[result.category]
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <IconComponent className="w-5 h-5" />
            {config?.label}
          </CardTitle>
          <Badge variant="secondary" className="text-lg font-bold">
            {result.count}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {result.topKeywords.slice(0, 5).map((keyword) => (
            <Badge key={keyword} variant="outline" className="text-xs">
              {keyword}
            </Badge>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
            Representative Reviews
          </p>
          {representativeReviews.map((review) => (
            <div
              key={review.id}
              className="text-xs text-slate-600 bg-white/60 rounded-md p-2 border border-slate-200"
            >
              "{review.text.substring(0, 120)}
              {review.text.length > 120 ? '...' : ''}"
            </div>
          ))}
        </div>

        <div className="text-xs text-slate-500 pt-2 border-t border-slate-200">
          Click to generate MVP brief →
        </div>
      </CardContent>
    </Card>
  );
}