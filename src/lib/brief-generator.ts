import { ClusterResult, MVPBrief, CategoryConfig } from '@/types';
import { getCategoryConfig } from './clustering';

export function generateMVPBrief(results: ClusterResult[]): MVPBrief | null {
  if (results.length === 0) return null;

  const topCategories = results.slice(0, 3);
  const totalReviews = results.reduce((sum, r) => sum + r.count, 0);

  const topCategory = topCategories[0];
  const topConfig = getCategoryConfig(topCategory.category);

  const problemStatement = generateProblemStatement(topCategory, topConfig);
  const targetAudience = inferTargetAudience(results);
  const keyFeatures = extractFeatures(results);
  const differentiators = identifyDifferentiators(results);

  const markdown = formatMarkdown(
    topConfig,
    problemStatement,
    targetAudience,
    keyFeatures,
    differentiators,
    results,
    totalReviews
  );

  return {
    title: `MVP Opportunity: ${topConfig?.label || 'Vertical SaaS'}`,
    problemStatement,
    targetAudience,
    keyFeatures,
    differentiators,
    markdown,
  };
}

function generateProblemStatement(
  category: ClusterResult,
  config?: CategoryConfig
): string {
  const reviewSample = category.reviews[0]?.text || '';
  const keywords = category.topKeywords.slice(0, 3).join(', ');

  return (
    `Based on analysis of ${category.count} reviews, users are struggling with ${config?.label.toLowerCase()}. ` +
    `Key pain points include: ${keywords}. ` +
    `Sample feedback: "${reviewSample.substring(0, 150)}${reviewSample.length > 150 ? '...' : ''}"`
  );
}

function inferTargetAudience(results: ClusterResult[]): string {
  const categories = results.map((r) => getCategoryConfig(r.category)?.label);

  if (categories.includes('Integration Limitations') && categories.includes('Reporting & Analytics')) {
    return 'SMBs and mid-market companies needing data-driven workflows';
  }
  if (categories.includes('Pricing Concerns')) {
    return 'Budget-conscious startups and small businesses';
  }
  if (categories.includes('Support Issues')) {
    return 'Non-technical users requiring strong customer support';
  }

  return 'Teams frustrated with existing solutions in this vertical';
}

function extractFeatures(results: ClusterResult[]): string[] {
  const features: string[] = [];

  results.forEach((result) => {
    const config = getCategoryConfig(result.category);
    if (!config) return;

    switch (config.id) {
      case 'ui-ux':
        features.push('Clean, intuitive interface with minimal learning curve');
        break;
      case 'reporting':
        features.push('Customizable dashboards and one-click exports');
        break;
      case 'pricing':
        features.push('Transparent, usage-based pricing');
        break;
      case 'migration':
        features.push('White-glove onboarding with data migration support');
        break;
      case 'support':
        features.push('24/7 chat support with <2 hour response time');
        break;
      case 'integrations':
        features.push('Open API and Zapier/Make integrations');
        break;
      case 'reliability':
        features.push('99.9% uptime SLA with real-time status page');
        break;
    }
  });

  return [...new Set(features)].slice(0, 3);
}

function identifyDifferentiators(results: ClusterResult[]): string[] {
  const differentiators: string[] = [];
  const categoryIds = results.map((r) => r.category);

  if (categoryIds.includes('pricing')) {
    differentiators.push('Transparent pricing - no hidden fees');
  }
  if (categoryIds.includes('support')) {
    differentiators.push('Premium support included in all plans');
  }
  if (categoryIds.includes('migration')) {
    differentiators.push('Free migration from competitors');
  }
  if (categoryIds.includes('integrations')) {
    differentiators.push('Pre-built integrations for common tools');
  }

  if (differentiators.length === 0) {
    differentiators.push('Built specifically for this vertical\'s unique needs');
  }

  return differentiators.slice(0, 2);
}

function formatMarkdown(
  config: CategoryConfig | undefined,
  problemStatement: string,
  targetAudience: string,
  features: string[],
  differentiators: string[],
  results: ClusterResult[],
  totalReviews: number
): string {
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  let markdown = `# MVP Opportunity Brief\n\n`;
  markdown += `**Generated:** ${date}\n`;
  markdown += `**Reviews Analyzed:** ${totalReviews}\n\n`;

  markdown += `---\n\n`;

  markdown += `## Problem Statement\n\n`;
  markdown += `${problemStatement}\n\n`;

  markdown += `## Target Audience\n\n`;
  markdown += `${targetAudience}\n\n`;

  markdown += `## Core Features (Build First)\n\n`;
  features.forEach((f) => (markdown += `- ${f}\n`));
  markdown += `\n`;

  markdown += `## Differentiators\n\n`;
  differentiators.forEach((d) => (markdown += `- ${d}\n`));
  markdown += `\n`;

  markdown += `## Risky Assumptions\n\n`;
  markdown += `- Users will switch from existing tools despite migration costs\n`;
  markdown += `- The identified pain points are severe enough to pay for a solution\n`;
  markdown += `- Market size is sufficient for a niche player\n\n`;

  markdown += `## Interview Questions\n\n`;
  markdown += `1. What's the biggest frustration with your current tool?\n`;
  markdown += `2. Have you tried alternatives? What stopped you from switching?\n`;
  markdown += `3. What would make you pay for a new solution?\n`;
  markdown += `4. How much time/money do you lose due to this pain point?\n`;
  markdown += `5. What's your budget for a tool that solves this?\n\n`;

  markdown += `## Cold DM Template\n\n`;
  markdown += `"Hi [Name], I noticed you mentioned struggling with ${config?.label.toLowerCase() || 'pain points'} in [Tool Name]. `;
  markdown += `We're building a solution that specifically addresses ${features[0]?.toLowerCase() || 'this issue'}. `;
  markdown += `Would you be open to a 10-min call to share your experience? I'd value your feedback."\n\n`;

  markdown += `---\n\n`;
  markdown += `_Generated by Review Miner - Find Vertical SaaS Opportunities in Customer Reviews_\n`;

  return markdown;
}