import {
  Component,
  inject,
  signal,
  effect,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PresentationStateService } from '../../../core/services/presentation-state.service';
import { PdfService } from '../../../core/services/pdf.service';

@Component({
  selector: 'app-preview',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './preview.component.html',
  styleUrl: './preview.component.scss',
})
export class PreviewComponent implements AfterViewInit {
  @ViewChild('previewFrame') private previewFrame!: ElementRef<HTMLIFrameElement>;

  readonly presentationState = inject(PresentationStateService);
  private readonly pdfService = inject(PdfService);

  /** Toggle between visual preview and code editor */
  readonly activeTab = signal<'preview' | 'code'>('preview');

  /** PDF generation loading state */
  readonly isPdfLoading = signal(false);

  /** Local code copy for the editor (syncs bidirectionally with state) */
  readonly editorCode = signal('');

  /** Zoom level for the preview iframe */
  readonly zoomLevel = signal(0.6);

  constructor() {
    // Sync state -> editor and auto-render preview when code changes
    effect(() => {
      const code = this.presentationState.code();
      this.editorCode.set(code);
      // Re-render iframe whenever code updates (from agent or editor)
      if (code) {
        setTimeout(() => this.renderPreview(code), 0);
      }
    });
  }

  ngAfterViewInit(): void {
    // Initial render if code already exists
    if (this.presentationState.code()) {
      this.renderPreview(this.presentationState.code());
    }
  }

  /** Write HTML/CSS into the sandboxed iframe */
  renderPreview(html: string): void {
    const iframe = this.previewFrame?.nativeElement;
    if (!iframe) return;

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) return;

    doc.open();
    doc.write(html);
    doc.close();
  }

  /** Called when user edits code in the editor textarea */
  onCodeChange(newCode: string): void {
    this.editorCode.set(newCode);
    this.presentationState.updateCode(newCode);
    this.renderPreview(newCode);
  }

  /** Switch tabs and re-render preview if switching to it */
  switchTab(tab: 'preview' | 'code'): void {
    this.activeTab.set(tab);
    if (tab === 'preview') {
      // Small delay to let iframe mount if it was hidden
      setTimeout(() => this.renderPreview(this.presentationState.code()), 50);
    }
  }

  /** Zoom controls */
  zoomIn(): void {
    this.zoomLevel.update((z) => Math.min(z + 0.1, 1.5));
  }

  zoomOut(): void {
    this.zoomLevel.update((z) => Math.max(z - 0.1, 0.3));
  }

  resetZoom(): void {
    this.zoomLevel.set(0.6);
  }

  /** Export current code as PDF via PDFShift */
  exportPdf(): void {
    const code = this.presentationState.code();
    if (!code) return;

    this.isPdfLoading.set(true);
    this.pdfService.convertToPdf(code).subscribe({
      next: (blob) => {
        this.pdfService.downloadPdf(blob, `syntax-presentation-${Date.now()}.pdf`);
        this.isPdfLoading.set(false);
      },
      error: (err) => {
        console.error('PDF conversion failed:', err);
        this.isPdfLoading.set(false);
      },
    });
  }

  /** Download the raw HTML/CSS as a .txt file */
  downloadTxt(): void {
    const code = this.presentationState.code();
    if (!code) return;

    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `syntax-presentation-${Date.now()}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  /** Download the raw HTML/CSS as an .html file for direct browser viewing */
  downloadHtml(): void {
    const code = this.presentationState.code();
    if (!code) return;

    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `syntax-presentation-${Date.now()}.html`;
    anchor.click();
    URL.revokeObjectURL(url);
  }
}
