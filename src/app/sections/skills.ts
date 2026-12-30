import { Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { mainSkill, skills } from '../data/skills';

@Component({
  selector: 'app-skills',
  template: `
    <section id="competencias" class="wrap band">
      <h2 class="title">{{ i.t({ pt: 'Competências profissionais', en: 'Professional skills' }) }}</h2>
      <div class="grid">
        <p class="main">{{ i.t(mainSkill) }}</p>
        <ul>
          @for (skill of skills; track $index) { <li>{{ i.t(skill) }}</li> }
        </ul>
      </div>
    </section>
  `,
  styles: `
    section { padding-top: 0; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 64px; }
    .main { color: var(--ink); font-size: clamp(1.7rem, 3.6vw, 2.6rem); font-weight: 600; line-height: 1.2; letter-spacing: -.015em; }
    ul { columns: 2; column-gap: 32px; }
    li { padding-block: 8px; color: var(--ink); break-inside: avoid; }
    @media (max-width: 860px) { .grid { grid-template-columns: minmax(0, 1fr); } }
    @media (max-width: 420px) { ul { columns: 1; } }
  `,
})
export class Skills {
  protected readonly i = inject(I18n);
  protected readonly mainSkill = mainSkill;
  protected readonly skills = skills;
}
