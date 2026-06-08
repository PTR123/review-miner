import { Review, CategoryType, CategoryConfig, ClusterResult } from '@/types';

const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    id: 'ui-ux',
    label: 'UI/UX Issues',
    keywords: [
      'interface',
      'cluttered',
      'confusing',
      'navigate',
      'dashboard',
      'design',
      'layout',
      'user-friendly',
      'intuitive',
      'ui',
      'ux',
      'hard to use',
      'complex',
      'overwhelming',
      'ugly',
      'not intuitive',
      'confusing interface',
      'clunky',
      'poor design',
      'bad ui',
      'difficult to use',
      'user experience',
      'navigation',
      'workflow',
    ],
    color: 'red',
    icon: 'Layout',
  },
  {
    id: 'reporting',
    label: 'Reporting & Analytics',
    keywords: [
      'report',
      'export',
      'metrics',
      'analytics',
      'data',
      'visualization',
      'chart',
      'insights',
      'tracking',
      'statistics',
      'missing data',
      'custom reports',
      'reporting',
      'no analytics',
      'can\'t export',
      'exporting',
      'dashboard',
      'reports',
      'analytics',
      'data export',
      'csv',
      'pdf',
      'visualization',
      'graphs',
    ],
    color: 'blue',
    icon: 'BarChart',
  },
  {
    id: 'pricing',
    label: 'Pricing Concerns',
    keywords: [
      'price',
      'expensive',
      'cost',
      'value',
      'pricing',
      'affordable',
      'budget',
      'roi',
      'subscription',
      'hidden fees',
      'overpriced',
      'not worth',
      'cheaper',
      'too expensive',
      'pricey',
      'costly',
      'pricing plan',
      'pricing tier',
      'free trial',
      'discount',
      'payment',
      'billing',
      'subscription cost',
    ],
    color: 'green',
    icon: 'DollarSign',
  },
  {
    id: 'migration',
    label: 'Migration Problems',
    keywords: [
      'migrate',
      'import',
      'export',
      'transfer',
      'data loss',
      'migration',
      'onboarding',
      'setup',
      'transition',
      'move data',
      'switch',
      'convert',
      'migration failed',
      'import failed',
      'data migration',
      'onboard',
      'getting started',
      'initial setup',
      'configuration',
      'implementation',
    ],
    color: 'purple',
    icon: 'ArrowRight',
  },
  {
    id: 'support',
    label: 'Support Issues',
    keywords: [
      'support',
      'help',
      'response',
      'documentation',
      'ticket',
      'customer service',
      'slow response',
      'unhelpful',
      'no help',
      'documentation missing',
      'support team',
      'contact',
      'help desk',
      'tech support',
      'customer support',
      'no support',
      'support ticket',
      'response time',
      'documentation',
      'docs',
      'help center',
    ],
    color: 'orange',
    icon: 'Headphones',
  },
  {
    id: 'integrations',
    label: 'Integration Limitations',
    keywords: [
      'integrate',
      'api',
      'zapier',
      'connection',
      'integration',
      'sync',
      'third-party',
      'plugin',
      'webhook',
      'doesn\'t integrate',
      'limited api',
      'compatibility',
      'connect',
      'syncing',
      'api access',
      'api key',
      'webhooks',
      'integrations',
      'integration',
      'third party',
      'slack integration',
      'salesforce',
      'hubspot',
    ],
    color: 'cyan',
    icon: 'Link',
  },
  {
    id: 'reliability',
    label: 'Reliability Issues',
    keywords: [
      'downtime',
      'bug',
      'crash',
      'slow',
      'performance',
      'reliability',
      'unstable',
      'error',
      'issue',
      'data loss',
      'outage',
      'loading',
      'freezes',
      'glitch',
      'bugs',
      'crashes',
      'slow performance',
      'lag',
      'latency',
      'uptime',
      'system down',
      'server error',
      'timeout',
      'not working',
      'broken',
    ],
    color: 'red',
    icon: 'AlertTriangle',
  },
];

export function clusterReviews(reviewTexts: string[]): ClusterResult[] {
  const reviews: Review[] = reviewTexts
    .filter((text) => text.trim().length > 0)
    .map((text, index) => ({
      id: `review-${index}`,
      text: text.trim(),
    }));

  const clusterMap = new Map<CategoryType, Review[]>();
  const keywordCounts = new Map<CategoryType, Map<string, number>>();

  CATEGORY_CONFIGS.forEach((config) => {
    clusterMap.set(config.id, []);
    keywordCounts.set(config.id, new Map());
  });

  reviews.forEach((review) => {
    const reviewLower = review.text.toLowerCase();

    CATEGORY_CONFIGS.forEach((config) => {
      const matchedKeywords: string[] = [];

      config.keywords.forEach((keyword) => {
        const keywordLower = keyword.toLowerCase();
        if (reviewLower.includes(keywordLower)) {
          matchedKeywords.push(keyword);

          const counts = keywordCounts.get(config.id)!;
          counts.set(keyword, (counts.get(keyword) || 0) + 1);
        }
      });

      if (matchedKeywords.length > 0) {
        review.keywords = matchedKeywords;
        review.category = config.id;
        clusterMap.get(config.id)!.push(review);
      }
    });
  });

  const results: ClusterResult[] = [];

  CATEGORY_CONFIGS.forEach((config) => {
    const matchedReviews = clusterMap.get(config.id)!;
    if (matchedReviews.length > 0) {
      const counts = keywordCounts.get(config.id)!;
      const sortedKeywords = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([keyword]) => keyword);

      results.push({
        category: config.id,
        count: matchedReviews.length,
        reviews: matchedReviews,
        topKeywords: sortedKeywords,
      });
    }
  });

  return results.sort((a, b) => b.count - a.count);
}

export function getCategoryConfig(
  categoryId: CategoryType
): CategoryConfig | undefined {
  return CATEGORY_CONFIGS.find((c) => c.id === categoryId);
}

export { CATEGORY_CONFIGS };