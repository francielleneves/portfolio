import { Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { company, roles } from '../data/experience';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experiencia" class="wrap band">
      <h2 class="title">{{ i.t({ pt: 'Experiência profissional', en: 'Professional experience' }) }}</h2>
      <div class="grid">
        <div class="company">
          <p class="brand">{{ company.name }}</p>
          <p>{{ i.t(company.context) }}</p>
        </div>
        <div class="roles">
          @for (role of roles; track $index) {
            <article>
              <h3>{{ i.t(role.title) }}</h3>
              @if (role.period; as period) { <p class="period">{{ i.t(period) }}</p> }
              <ul [class.long]="role.tasks.length > 6">
                @for (task of role.tasks; track $index) { <li>{{ i.t(task) }}</li> }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    section { padding-top: 24px; }
    .grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr); gap: 32px 56px; }
    .company { position: sticky; top: 104px; align-self: start; }
    .brand { color: var(--blue); font-size: clamp(3rem, 6vw, 4.8rem); font-weight: 760; font-stretch: 122%; line-height: 1; letter-spacing: -.035em; margin-bottom: 14px; }
    .roles { display: grid; gap: 52px; }
    h3 { font-size: clamp(1.3rem, 2.4vw, 1.65rem); }
    .period { margin-top: 6px; color: var(--blue); font-weight: 600; }
    ul { margin-top: 18px; }
    .long { columns: 2; column-gap: 40px; }
    li { position: relative; padding-left: 22px; margin-bottom: 12px; break-inside: avoid; }
    li::before { content: ''; position: absolute; left: 0; top: .78em; width: 11px; height: 2px; background: var(--blue); }
    @media (max-width: 860px) {
      .grid { grid-template-columns: minmax(0, 1fr); }
      .company { position: static; }
      .long { columns: 1; }
    }
  `,
})
export class Experience {
  protected readonly i = inject(I18n);
  protected readonly company = company;
  protected readonly roles = roles;
}
