import { Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { profile } from '../data/profile';
import { ResumeButton } from '../ui/resume-button';

@Component({
  selector: 'app-contact',
  imports: [ResumeButton],
  template: `
    <footer id="contato" class="band night">
      <div class="wrap grid">
        <div class="lead">
          <h2>{{ i.t({ pt: 'Vamos conversar', en: "Let's talk" }) }}</h2>
          <p>{{ i.t(p.availability) }}.</p>
          <div class="actions">
            <a class="btn main" [href]="contactUrl" [attr.target]="p.email ? null : '_blank'" rel="noopener noreferrer">{{ i.t({ pt: 'Entrar em contato', en: 'Get in touch' }) }}</a>
            <app-resume-button />
          </div>
        </div>
        <dl>
          <div><dt>GitHub</dt><dd><a class="link" [href]="p.github" target="_blank" rel="noopener noreferrer">{{ short(p.github) }}</a></dd></div>
          <div><dt>LinkedIn</dt><dd><a class="link" [href]="p.linkedin" target="_blank" rel="noopener noreferrer">{{ short(p.linkedin) }}</a></dd></div>
          <div>
            <dt>{{ i.t({ pt: 'E-mail', en: 'Email' }) }}</dt>
            <dd>
              @if (p.email) { <a class="link" [href]="'mailto:' + p.email">{{ p.email }}</a> }
              @else { {{ i.t({ pt: 'Em breve', en: 'Coming soon' }) }} }
            </dd>
          </div>
        </dl>
      </div>
    </footer>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 64px; align-items: end; }
    h2 { font-size: clamp(2.6rem, 6.4vw, 4.6rem); font-stretch: 122%; line-height: 1; letter-spacing: -.035em; margin-bottom: 18px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
    dl > div { display: flex; flex-wrap: wrap; gap: 4px 20px; padding-block: 16px; border-top: 1px solid #2c2a63; }
    dt { width: 84px; }
    dd { overflow-wrap: anywhere; }
    @media (max-width: 860px) { .grid { grid-template-columns: minmax(0, 1fr); } }
  `,
})
export class Contact {
  protected readonly i = inject(I18n);
  protected readonly p = profile;
  /** Sem e-mail configurado, o botão leva ao LinkedIn. */
  protected readonly contactUrl = profile.email ? `mailto:${profile.email}` : profile.linkedin;

  protected short(url: string): string {
    return url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
  }
}
