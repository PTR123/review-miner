# Review Miner

Find Vertical SaaS Opportunities Hidden in Customer Reviews

## Overview

Review Miner is a single-page SaaS demo that helps indie developers discover vertical SaaS opportunities by clustering customer reviews into pain point categories. It uses keyword-based clustering on the frontend (no backend required) and generates MVP opportunity briefs in Markdown format.

## Features

- **Hero Section**: Value proposition for indie developers seeking vertical SaaS ideas
- **Review Input**: Paste or load sample customer reviews
- **Pain Point Clustering**: 7 category classification:
  - UI/UX Issues
  - Reporting & Analytics
  - Pricing Concerns
  - Migration Problems
  - Support Issues
  - Integration Limitations
  - Reliability Issues
- **MVP Brief Generation**: Auto-generated Markdown brief with:
  - Problem statement
  - Target audience
  - Core features
  - Differentiators
  - Interview questions
  - Cold DM template
- **Copy Markdown**: One-click clipboard copy
- **Email Capture**: Waitlist signup (localStorage demo)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui (manual implementation)
- **Icons**: Lucide React
- **State**: React useState (no global state)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

Deploy to Vercel:

```bash
vercel --prod
```

## Project Structure

```
review-miner/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Main page
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── hero-section.tsx
│   │   ├── review-input.tsx
│   │   ├── category-card.tsx
│   │   ├── analysis-dashboard.tsx
│   │   ├── mvp-brief.tsx
│   │   ├── email-capture.tsx
│   │   ├── footer.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── textarea.tsx
│   │       ├── input.tsx
│   │       └── badge.tsx
│   ├── lib/
│   │   ├── clustering.ts     # Keyword clustering logic
│   │   ├── brief-generator.ts # MVP brief generation
│   │   ├── sample-data.ts    # Sample reviews
│   │   └── utils.ts          # Utility functions
│   └── types/
│       └── index.ts          # TypeScript types
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Demo

Load sample reviews by clicking the "Load Sample Reviews" button, which includes 30+ realistic customer reviews covering all 7 pain point categories.

## License

MIT

---

Built for indie developers seeking vertical SaaS opportunities.