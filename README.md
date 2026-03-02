# Syntax Presenter

An Angular 21 application that integrates with the Syntax GenAI multi-agent orchestration system to generate AI-powered presentations through a conversational interface.

## Overview

This project provides a modern web interface where users can chat with an AI agent to create professional presentations. The system uses a multi-agent architecture where:

1. **PresentationComposerAgent** — The main orchestrator that coordinates sub-agents
2. **Research Agents** — Gather information from internal/external sources
3. **SlideArchitectAgent** — Plans the presentation structure
4. **SlideDataCuratorAgent** — Creates the content
5. **PresentationCoderAgent** — Generates HTML/CSS code

## Features

- **Conversational Interface** — Chat with the AI to describe your presentation needs
- **Live Preview** — See your presentation rendered in real-time
- **Code Editor** — Edit the generated HTML/CSS directly
- **PDF Export** — Convert presentations to PDF
- **Markdown Support** — Beautiful rendering of AI responses

## Tech Stack

- **Angular 21** — Latest stable with standalone components & signals
- **ngx-markdown** — Markdown rendering
- **Express.js** — Local proxy for CORS bypass
- **PDFShift API** — HTML to PDF conversion

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Configuration

1. Copy the example environment file:

```bash
cp src/environments/environment.example.ts src/environments/environment.ts
```

2. Edit `src/environments/environment.ts` with your API keys:

```typescript
export const environment = {
  production: false,

  // Get from your Syntax platform dashboard
  agentApiUrl: 'https://studio-api.ai.syntax-rnd.com/api/v1/agents/YOUR_AGENT_ID/invoke',
  agentApiKey: 'sk-YOUR_API_KEY',

  // Sign up at https://pdfshift.io
  pdfShiftUrl: 'https://api.pdfshift.io/v3/convert/pdf',
  pdfShiftApiKey: 'sk_YOUR_PDFSHIFT_KEY',
};
```

### Running the Application

1. Start the proxy server (separate terminal):

```bash
node proxy.js
```

2. Start the Angular app:

```bash
npx ng serve
```

3. Open `http://localhost:4200`

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/          # TypeScript interfaces
│   │   └── services/        # API services
│   ├── features/
│   │   ├── chat/           # Chat component
│   │   └── preview/        # Preview component
│   └── shared/
│       └── workspace/       # Main layout
├── environments/            # API configuration
└── styles.scss             # Global styles
```

## Usage Flow

1. **Describe Your Presentation** — Type a description (e.g., "Create a 6-slide executive presentation about cloud migration")
2. **Review the Plan** — The AI shows you the proposed slide structure
3. **Approve** — Confirm to generate the full presentation
4. **Preview** — See the rendered presentation in the right panel
5. **Export** — Download as HTML, TXT, or PDF

## Building for Production

```bash
npx ng build
```

Output: `dist/syntax-presenter/`

## API Integration

### Agent API

The app communicates with the Syntax GenAI orchestrator:

- **Endpoint**: `POST /api/v1/agents/{agent_id}/invoke`
- **Headers**: `x-api-key: YOUR_KEY`
- **Body**: `{ "input": [{"type": "text", "text": "..."}], "session_id": "..." }`

### PDFShift API

HTML to PDF conversion:

- **Endpoint**: `POST https://api.pdfshift.io/v3/convert/pdf`
- **Header**: `X-API-Key: YOUR_KEY`
- **Body**: `{ "source": "<html>...</html>" }`

## License

Proprietary — Syntax GmbH
