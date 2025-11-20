# BHI Causeway - BCG Henderson Institute Engagement Platform

A dynamic engagement website built with TypeScript, React, and Node.js to enable BCG partners to better engage with the BCG Henderson Institute.

## Features

- **User Persona Selection**: Choose your role (CCO, GPAL/RPAL, Case Team Leader/Member) and practice area
- **Customized Content Views**: Four content dimensions:
  - **Seat at the Table**: CEO and board-level topics
  - **Commercial Development**: Topics with direct commercialization paths
  - **Thought Leadership**: Future-oriented publications
  - **Client Insight**: Client interest in BCG publications
- **Expert Engagement**: Browse experts (Insight Leaders and BHI Fellows), view their engagements, and contact them
- **Research Submission**: Submit your research for consideration
- **Custom Agent**: Ask questions about BHI research and how it can help you
- **About BHI**: Learn about the BCG Henderson Institute and its leadership team

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies for all workspaces:
```bash
npm run install:all
```

Or install individually:
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### Development

Run both frontend and backend in development mode:

```bash
npm run dev
```

Or run separately:

```bash
# Frontend (runs on http://localhost:3000)
npm run dev:frontend

# Backend (runs on http://localhost:3001)
npm run dev:backend
```

### Building for Production

```bash
npm run build
```

## Project Structure

```
.
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── types/         # TypeScript types
│   └── package.json
├── backend/           # Node.js backend API
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── services/      # Business logic
│   │   └── types/         # TypeScript types
│   └── package.json
└── package.json       # Root package.json with workspace scripts
```

## API Endpoints

### User
- `POST /api/users/preferences` - Save user preferences
- `GET /api/users/preferences/:userId` - Get user preferences

### Content
- `POST /api/content/filtered` - Get filtered publications
- `GET /api/content/dimensions/:dimension` - Get content by dimension

### Experts
- `GET /api/experts` - Get experts (optionally filtered by practice area)
- `GET /api/experts/:id` - Get expert details
- `GET /api/experts/:id/engagements` - Get expert engagements

### Research
- `POST /api/research/submit` - Submit research information
- `POST /api/research/query` - Query custom agent

## Industry Practice Areas

- Consumer
- Healthcare
- Financial Institutions
- Insurance
- Technology, Media & Telco
- Industrial Goods
- Principal Investors & Private Equity
- Travel, Cities & Infrastructure
- Public Sector
- Energy

## Future Enhancements

- Authentication integration to automatically read user persona and practice area
- Database integration for publications, experts, and engagements
- AI-powered custom agent with LLM integration
- Real-time updates and notifications
- Advanced filtering and search capabilities

## License

Proprietary - BCG Henderson Institute

