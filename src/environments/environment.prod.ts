/**
 * Production environment — swap keys via CI/CD pipeline
 */
export const environment = {
  production: true,

  // Configure via CI/CD environment variables
  agentApiUrl: 'https://studio-api.ai.syntax-rnd.com/api/v1/agents/YOUR_AGENT_ID/invoke',
  agentApiKey: 'sk-YOUR_API_KEY',

  pdfShiftUrl: 'https://api.pdfshift.io/v3/convert/pdf',
  pdfShiftApiKey: 'sk_YOUR_PDFSHIFT_KEY',
};
