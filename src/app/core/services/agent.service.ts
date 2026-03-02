import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AgentResponse } from '../models/chat.models';

/** Communicates with the Syntax GenAI PresentationComposerAgent */
@Injectable({ providedIn: 'root' })
export class AgentService {
  private readonly headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'x-api-key': environment.agentApiKey,
  });

  constructor(private http: HttpClient) {}

  /**
   * Sends a user prompt to the orchestrator and returns the agent response.
   * The session_id maintains conversation context across turns.
   */
  sendMessage(text: string, sessionId: string): Observable<AgentResponse> {
    const body = {
      input: [{ type: 'text', text }],
      session_id: sessionId,
    };

    return this.http
      .post<Record<string, unknown>>(environment.agentApiUrl, body, {
        headers: this.headers,
      })
      .pipe(
        tap((raw) => console.log('[AgentService] Raw API response:', raw)),
        map((raw) => {
          const output = (raw['output'] as string) ?? '';
          console.log('[AgentService] Output length:', output.length);

          // Extract file_url from markdown link in the output text
          const fileUrl = this.extractFileUrl(output);
          console.log('[AgentService] Extracted fileUrl:', fileUrl);

          return { message: output, file_url: fileUrl ?? undefined };
        })
      );
  }

  /**
   * Extracts .txt file URL from markdown-style links in the text.
   * Example: [filename.txt](https://...filename.txt?query...)
   */
  private extractFileUrl(text: string): string | null {
    // Match markdown link: [text](url) where url ends with .txt
    // Handle URLs with query params, special chars, and closing parens
    const markdownLinkRegex = /\[([^\]]*\.txt)\]\(([^)]+)\)/gi;
    const match = text.match(markdownLinkRegex);
    
    if (match) {
      // Extract URL from the parentheses
      const urlMatch = match[0].match(/\(([^)]+)\)/);
      if (urlMatch && urlMatch[1].endsWith('.txt')) {
        return urlMatch[1];
      }
    }

    // Fallback: match any .txt URL directly (for non-markdown URLs)
    const directUrlRegex = /(https?:\/\/[^\s\)"]+\.txt[^"\s]*)/gi;
    const directMatch = text.match(directUrlRegex);
    return directMatch ? directMatch[0] : null;
  }
}
