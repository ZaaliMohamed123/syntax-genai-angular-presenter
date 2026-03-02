import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PdfConversionResult } from '../models/chat.models';

/**
 * Converts HTML/CSS presentation code to PDF via PDFShift API.
 * Note: PDFShift is server-to-server. In production, proxy through your backend
 * to avoid exposing the API key in the browser.
 */
@Injectable({ providedIn: 'root' })
export class PdfService {
  private readonly headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'X-API-Key': environment.pdfShiftApiKey,
  });

  constructor(private http: HttpClient) {}

  /** Sends HTML source to PDFShift and returns raw PDF bytes as a Blob */
  convertToPdf(htmlContent: string): Observable<Blob> {
    return this.http.post(
      environment.pdfShiftUrl,
      { source: htmlContent },
      { headers: this.headers, responseType: 'blob' }
    );
  }

  /** Triggers a browser download for the generated PDF blob */
  downloadPdf(blob: Blob, fileName: string): void {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    anchor.click();
    URL.revokeObjectURL(url);
  }
}
