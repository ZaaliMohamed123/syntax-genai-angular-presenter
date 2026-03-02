import { Component, signal, ViewChild, ElementRef, AfterViewChecked, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MarkdownModule } from 'ngx-markdown';
import { HttpClient } from '@angular/common/http';
import { ChatMessage } from '../../../core/models/chat.models';
import { AgentService } from '../../../core/services/agent.service';
import { SessionService } from '../../../core/services/session.service';
import { PresentationStateService } from '../../../core/services/presentation-state.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, MarkdownModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent implements AfterViewChecked {
  @ViewChild('messageContainer') private messageContainer!: ElementRef;

  private readonly agentService = inject(AgentService);
  private readonly sessionService = inject(SessionService);
  private readonly presentationState = inject(PresentationStateService);
  private readonly http = inject(HttpClient);

  /** All chat messages */
  readonly messages = signal<ChatMessage[]>([]);

  /** Current input text */
  readonly inputText = signal('');

  /** Loading indicator while agent processes */
  readonly isLoading = signal(false);

  private shouldScroll = false;

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  /** Send user message to the orchestrator */
  send(): void {
    const text = this.inputText().trim();
    if (!text || this.isLoading()) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: this.generateId(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    this.messages.update((msgs) => [...msgs, userMsg]);
    this.inputText.set('');
    this.isLoading.set(true);
    this.shouldScroll = true;

    // Call agent
    this.agentService.sendMessage(text, this.sessionService.getSessionId()).subscribe({
      next: (response) => {
        console.log('[ChatComponent] Agent response received:', {
          hasMessage: !!response.message,
          messageLength: response.message?.length,
          hasFileUrl: !!response.file_url,
          fileUrl: response.file_url,
        });

        const agentMsg: ChatMessage = {
          id: this.generateId(),
          role: 'agent',
          content: response.message,
          timestamp: new Date(),
          fileUrl: response.file_url,
        };
        this.messages.update((msgs) => [...msgs, agentMsg]);
        this.isLoading.set(false);
        this.shouldScroll = true;

        // If the response includes a TXT file, fetch and set as presentation code
        if (response.file_url) {
          console.log('[ChatComponent] Fetching presentation code from:', response.file_url);
          this.fetchPresentationCode(response.file_url);
        }
      },
      error: (err) => {
        const errorMsg: ChatMessage = {
          id: this.generateId(),
          role: 'agent',
          content: 'Sorry, something went wrong while processing your request. Please try again.',
          timestamp: new Date(),
        };
        this.messages.update((msgs) => [...msgs, errorMsg]);
        this.isLoading.set(false);
        this.shouldScroll = true;
        console.error('Agent API error:', err);
      },
    });
  }

  /** Handle Enter key (Shift+Enter for newline) */
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  /** Start a new conversation session */
  resetChat(): void {
    this.sessionService.resetSession();
    this.messages.set([]);
    this.presentationState.clear();
  }

  /** Fetch the TXT file content and push it into presentation state */
  private fetchPresentationCode(url: string): void {
    console.log('[ChatComponent] Fetching TXT via proxy (POST) from URL:', url);
    // Use POST to avoid URL encoding issues
    this.http.post('/api/presentation', { url }, { responseType: 'text' }).subscribe({
      next: (code) => {
        console.log('[ChatComponent] Received code, length:', code.length);
        this.presentationState.setCode(code);
      },
      error: (err) => console.error('[ChatComponent] Failed to fetch presentation TXT:', err),
    });
  }

  private scrollToBottom(): void {
    const el = this.messageContainer?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }

  private generateId(): string {
    return `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  }
}
