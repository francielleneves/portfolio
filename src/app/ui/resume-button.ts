import { Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { profile } from '../data/profile';

/** Botão do currículo. Sem arquivo configurado, avisa "em breve". */
@Component({
  selector: 'app-resume-button',
  template: `
    @if (url) {
      <a class="btn" [href]="url" target="_blank" rel="noopener noreferrer">{{ i.t({ pt: 'Ver currículo em PDF', en: 'View résumé (PDF)' }) }}</a>
    } @else {
      <span class="btn off">{{ i.t({ pt: 'Currículo em PDF em breve', en: 'Résumé PDF coming soon' }) }}</span>
    }
  `,
})
export class ResumeButton {
  protected readonly i = inject(I18n);
  protected readonly url = profile.resumeUrl;
}
