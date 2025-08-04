# Ripples UGC - Brand Frontend

A comprehensive platform for brands to manage, analyze, and optimize user-generated content campaigns.

## Overview

The Brand Frontend portal in the Ripples UGC platform empowers brands with tools to:

-   Manage and track UGC campaigns
-   Review and approve creator content submissions
-   Analyze campaign performance metrics
-   Configure reward structures and eligibility criteria
-   Interact with content creators
-   Track ROI on UGC investments

## Tech Stack

-   **Framework**: Next.js 15 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **UI Components**: shadcn/ui
-   **Form Handling**: React Hook Form + Zod
-   **Charts**: Recharts
-   **Icons**: Lucide React
-   **State Management**: React Context
-   **API Communication**: Axios
-   **Logging**: Winston
-   **Authentication**: Email/Password with JWT

## Key Features

-   📊 **UGC Content Management**

    -   Review, approve, and reject creator submissions
    -   Filter and search content by various criteria
    -   Track content performance

-   🚀 **Campaign Management**

    -   Create multi-step campaign setup process
    -   Configure tiered reward structures
    -   Set eligibility criteria and requirements
    -   Manage campaign status (draft, active, completed)

-   📈 **Performance Analytics**

    -   Real-time metrics dashboard
    -   Engagement rate tracking
    -   ROI analysis
    -   Creator performance insights

-   💰 **Reward Configuration**

    -   Follower-based tier system
    -   Bonus rules (engagement, virality, amplification)
    -   Custom reward structures

-   🔍 **Creator Management**

    -   View and filter creators
    -   Track creator performance
    -   Manage creator relationships

-   🎨 **Modern UI/UX**
    -   Responsive design optimized for all devices
    -   Intuitive navigation with collapsible sidebar
    -   Clean, professional aesthetic

## Project Structure

```
ugc-brand-frontend/
├── app/                   # Next.js App Router pages
│   ├── analytics/         # Analytics dashboard
│   ├── campaign/          # Campaign management
│   ├── dashboard/         # Main dashboard
│   ├── settings/          # User settings
│   └── auth/              # Authentication pages
├── components/            # Reusable UI components
│   ├── ui/                # Base UI components
│   ├── campaign-form/     # Campaign creation forms
│   ├── dashboard/         # Dashboard components
│   └── shared/            # Shared components
├── lib/                   # Utility libraries
│   ├── api/               # API services
│   └── utils/             # Helper functions
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript type definitions
│   ├── dtos/              # Data Transfer Objects
│   └── models/            # Data models
├── styles/                # Global styles
└── public/                # Static assets
```

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/your-organization/goripples-ugc.git
cd goripples-ugc/ugc-brand-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:
   Create a `.env` file with the following variables:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Deployment

1. Build the application:

```bash
npm run build
```

2. Start the production server:

```bash
npm run start
```

## Authentication & Security

The application uses JWT-based authentication. All API requests to protected routes include the JWT token in the Authorization header.

## API Integration

The frontend communicates with the UGC backend service, which provides REST API endpoints for:

-   Campaign management
-   Content submission review
-   Analytics data
-   User authentication

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Submit a pull request

## Related Projects

-   **UGC User Frontend**: The creator-facing portal for content submission and management
-   **UGC Backend**: The API server that powers both frontend applications

## License

[MIT License](LICENSE)
