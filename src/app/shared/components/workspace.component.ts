import { Component } from '@angular/core';
import { ChatComponent } from '../../features/chat/components/chat.component';
import { PreviewComponent } from '../../features/preview/components/preview.component';

/** Main workspace layout: chat on the left, preview on the right */
@Component({
  selector: 'app-workspace',
  standalone: true,
  imports: [ChatComponent, PreviewComponent],
  templateUrl: './workspace.component.html',
  styleUrl: './workspace.component.scss',
})
export class WorkspaceComponent {}
