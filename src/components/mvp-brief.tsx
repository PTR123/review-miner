'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MVPBrief as MVPBriefType, ClusterResult } from '@/types';
import { getCategoryConfig } from '@/lib/clustering';
import { Copy, Check, FileText } from 'lucide-react';

interface MVPBriefProps {
  brief: MVPBriefType;
  selectedCategory: ClusterResult | null;
}

export function MVPBrief({ brief, selectedCategory }: MVPBriefProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(brief.markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = brief.markdown;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const config = selectedCategory
    ? getCategoryConfig(selectedCategory.category)
    : null;

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <Card className="border-2 border-slate-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                MVP Opportunity Brief
              </CardTitle>
              {config && (
                <Badge variant="outline" className="text-sm">
                  Based on: {config.label}
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-2">Problem Statement</h3>
              <p className="text-sm text-slate-700">{brief.problemStatement}</p>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-2">Target Audience</h3>
              <p className="text-sm text-slate-700">{brief.targetAudience}</p>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-2">Core Features</h3>
              <ul className="space-y-1 text-sm text-slate-700">
                {brief.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-600 mt-0.5">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-2">Differentiators</h3>
              <ul className="space-y-1 text-sm text-slate-700">
                {brief.differentiators.map((d, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-purple-600 mt-0.5">•</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <div className="text-xs text-slate-500">
                Full Markdown brief ready to copy
              </div>

              <Button onClick={handleCopy} variant="outline" className="gap-2">
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Markdown
                  </>
                )}
              </Button>
            </div>

            <details className="bg-slate-50 rounded-lg border border-slate-200">
              <summary className="cursor-pointer p-4 font-semibold text-slate-900 hover:bg-slate-100 rounded-lg">
                View Full Markdown Brief
              </summary>
              <div className="p-4 pt-0">
                <pre className="text-xs text-slate-700 whitespace-pre-wrap font-mono bg-white p-4 rounded border border-slate-200 overflow-auto max-h-96">
                  {brief.markdown}
                </pre>
              </div>
            </details>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}