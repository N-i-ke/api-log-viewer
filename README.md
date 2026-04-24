# API Log Viewer - Developer Dashboard

A modern, responsive API log viewer dashboard built with Next.js, TypeScript, and shadcn/ui. This application provides real-time monitoring and analysis of API requests with a clean, professional interface.

## Features

- **Log List Display**: View API logs in a clean table format with method, endpoint, status code, response time, and timestamp
- **Advanced Filtering**: Filter logs by HTTP method, status code range (2xx, 4xx, 5xx), and search by endpoint
- **Detailed Log View**: Click any log to view detailed information including request/response headers and bodies
- **Real-time Updates**: Simulated real-time log updates with toggle functionality
- **Status Code Color Coding**: Visual indicators for success (green), client errors (yellow), and server errors (red)
- **Dark Mode**: Full dark mode support with system preference detection
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Built with shadcn/ui components and TailwindCSS for a professional look

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **UI Components**: shadcn/ui (Radix UI based)
- **Theme**: next-themes for dark mode
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20+ or 22+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd api-log-viewer
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── log-table.tsx       # Log list table component
│   ├── log-filters.tsx     # Filter and search component
│   ├── log-detail-modal.tsx # Log detail modal
│   ├── theme-toggle.tsx    # Dark mode toggle
│   └── theme-provider.tsx  # Theme provider wrapper
├── lib/
│   ├── mock-data.ts        # Mock data generation
│   └── utils.ts            # Utility functions
└── types/
    └── api-log.ts          # TypeScript type definitions
```

## Usage

### Viewing Logs
- Logs are displayed in a table with color-coded status badges
- Click on any log row to view detailed information in a modal

### Filtering
- Use the search input to filter by endpoint
- Select HTTP method from the dropdown to filter by method type
- Select status code range to filter by success/error status

### Real-time Updates
- Click "Start Real-time" to enable simulated real-time log updates
- New logs will appear every 3 seconds
- Click "Stop Updates" to pause the simulation

### Dark Mode
- Use the theme toggle in the top-right corner to switch between light, dark, and system themes

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This project can be deployed to any platform that supports Next.js:

- [Vercel](https://vercel.com) (recommended)
- [Netlify](https://netlify.com)
- [Railway](https://railway.app)
- Self-hosted with Node.js

## Future Enhancements

- Real WebSocket integration for actual real-time logs
- Export logs to CSV/JSON
- Log pagination and virtual scrolling
- Advanced analytics and charts
- Custom date range filtering
- Log bookmarking and annotations

## License

MIT License - feel free to use this project for your portfolio or commercial purposes.
