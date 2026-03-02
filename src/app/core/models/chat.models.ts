/** Represents a single chat message between user and agent */
export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  /** URL to generated TXT file (agent responses only) */
  fileUrl?: string;
}

/** Payload sent to the Syntax orchestrator API */
export interface AgentRequest {
  input: AgentInputItem[];
  session_id: string;
}

/** A single input item in the agent request */
export type AgentInputItem =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } };

/** Response returned by the Syntax orchestrator API */
export interface AgentResponse {
  message: string;
  file_url?: string;
}

/** Result of a PDFShift conversion */
export interface PdfConversionResult {
  status: 'success' | 'error';
  fileName?: string;
  contentType?: string;
  fileDataBase64?: string;
  message: string;
}
