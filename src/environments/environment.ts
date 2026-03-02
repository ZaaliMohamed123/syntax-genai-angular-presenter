/**
 * Development environment configuration
 * Copy this file to environment.ts and fill in your API keys:
 *   cp src/environments/environment.example.ts src/environments/environment.ts
 */
export const environment = {
  production: false,

  // Syntax GenAI multi-agent orchestrator endpoint
  // Get this from your Syntax platform dashboard
  agentApiUrl: 'https://studio-api.ai.syntax-rnd.com/api/v1/agents/YOUR_AGENT_ID/invoke',
  agentApiKey: 'sk-YOUR_API_KEY',

  // PDFShift HTML-to-PDF conversion
  // Sign up at https://pdfshift.io
  pdfShiftUrl: 'https://api.pdfshift.io/v3/convert/pdf',
  pdfShiftApiKey: 'sk_YOUR_PDFSHIFT_KEY',
};
