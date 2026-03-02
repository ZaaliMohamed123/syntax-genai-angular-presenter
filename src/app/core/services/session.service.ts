import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';

/** Manages the conversation session ID for agent context continuity */
@Injectable({ providedIn: 'root' })
export class SessionService {
  private sessionId = this.generateId();

  /** Returns current session ID */
  getSessionId(): string {
    return this.sessionId;
  }

  /** Resets to a new session (starts fresh conversation) */
  resetSession(): string {
    this.sessionId = this.generateId();
    return this.sessionId;
  }

  private generateId(): string {
    return `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }
}
