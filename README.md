# Syntax Presenter

A modern Angular 21 application for generating AI-powered presentations via the Syntax GenAI multi-agent orchestration system.

## Features

- **AI-Powered Chat Interface** — Interact with the Syntax PresentationComposerAgent to generate professional presentations
- **Live Preview** — See your presentation rendered in real-time as HTML/CSS
- **Live Code Editor** — Edit the generated HTML/CSS directly and watch changes reflect instantly
- **PDF Export** — Convert your presentation to PDF (via PDFShift API)
- **Markdown Support** — Agent responses are beautifully rendered with markdown support
- **Syntax Brand Design** — Enterprise-grade UI with your company's color palette

## Architecture

```
src/
├── app/
│   ├── core/
│   │   ├── models/          # TypeScript interfaces (ChatMessage, AgentRequest, etc.)
│   │   └── services/        # AgentService, PdfService, SessionService, PresentationStateService
│   ├── features/
│   │   ├── chat/           # Chat component with markdown rendering
│   │   └── preview/        # Presentation preview + code editor + PDF export
│   └── shared/
│       └── workspace/      # Main layout: chat left, preview right
├── environments/            # API configuration (keys, endpoints)
└── styles.scss             # Global theme with Syntax brand tokens
```

## Prerequisites

- Node.js 18+
- npm 9+

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Your Logo (Optional)

Place your company logo at:

```
public/logo/syntax-logo.png
```

### 3. Start the Proxy Server

The proxy bypasses CORS for Azure Blob file downloads. Open a **separate terminal**:

```bash
node proxy.js
```

You should see: `[Proxy] Server listening at http://localhost:3000`

### 4. Start the Angular App

In another terminal:

```bash
npx ng serve
```

Open `http://localhost:4200` in your browser.

## Configuration

### API Keys

Edit `src/environments/environment.ts` to configure:

```typescript
export const environment = {
  production: false,

  // Syntax GenAI Multi-Agent Orchestrator
  agentApiUrl: 'https://studio-api.ai.syntax-rnd.com/api/v1/agents/.../invoke',
  agentApiKey: 'sk-...',

  // PDFShift for PDF generation
  pdfShiftUrl: 'https://api.pdfshift.io/v3/convert/pdf',
  pdfShiftApiKey: 'sk_...',
};
```

## Usage

1. **Chat with the AI** — Describe the presentation you need (e.g., "Create a 6-slide executive presentation about SAP on AWS")
2. **Review the Plan** — The agent shows you the slide structure for approval
3. **Approve** — Confirm to generate the full presentation
4. **Preview** — Watch the rendered presentation appear in the right panel
5. **Export** — Download as HTML, TXT, or PDF

### Keyboard Shortcuts

- `Enter` — Send message
- `Shift + Enter` — New line in input
- `← →` — Navigate slides in preview

## Building for Production

```bash
npx ng build
```

Output will be in `dist/syntax-presenter/`.

## Tech Stack

- **Angular 21** — Latest stable with standalone components and signals
- **ngx-markdown** — Markdown rendering in Angular
- **Express.js** — Local proxy server for CORS bypass
- **PDFShift API** — HTML to PDF conversion

## License

Proprietary — Syntax GmbH
