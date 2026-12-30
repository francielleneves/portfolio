import { Component, inject, input } from '@angular/core';
import { I18n } from '../core/i18n';
import { Project } from '../data/projects';

@Component({
  selector: 'app-project-card',
  host: { '[class.featured]': 'featured()' },
  template: `
    <div class="head">
      <h3>{{ i.t(project().title) }}</h3>
      @if (project().status; as status) {
        <p class="status">{{ i.t(status) }}</p>
      }
    </div>
    <div class="body">
      <p>{{ i.t(project().description) }}</p>
      @if (project().tech.length) {
        <ul [attr.aria-label]="i.t({ pt: 'Tecnologias', en: 'Technologies' })">
          @for (item of project().tech; track $index) {
            <li>{{ i.t(item) }}</li>
          }
        </ul>
      }
      @if (project().github) {
        <p class="repo links">
          @if (project().demo; as demo) {
            <a class="link" [href]="demo" target="_blank" rel="noopener noreferrer" [attr.aria-label]="i.t({ pt: 'Abrir projeto: ', en: 'Open project: ' }) + i.t(project().title)">{{ i.t({ pt: 'Abrir projeto', en: 'Open project' }) }}</a>
          }
          <a class="link" [href]="project().github" target="_blank" rel="noopener noreferrer" [attr.aria-label]="i.t({ pt: 'Ver no GitHub: ', en: 'View on GitHub: ' }) + i.t(project().title)">{{ i.t({ pt: 'Ver no GitHub', en: 'View on GitHub' }) }}</a>
        </p>
      } @else {
        <p class="repo soon">{{ i.t({ pt: 'Repositório em breve', en: 'Repository coming soon' }) }}</p>
      }
    </div>
  `,
  styles: `
    :host { display: flex; flex-direction: column; gap: 14px; padding: 28px; border-radius: 6px; background: var(--raised); }
    .body { display: flex; flex-direction: column; gap: 20px; flex: 1; }
    ul { display: flex; flex-wrap: wrap; gap: 8px; }
    li { padding: 3px 11px; border: 1px solid #4b5468; border-radius: 99px; color: var(--ink); font-size: .875rem; }
    .repo { margin-top: auto; align-self: flex-start; }
    .links { display: flex; flex-wrap: wrap; gap: 8px 24px; }
    .soon { font-size: .9375rem; }
    .status { color: var(--pink); font-weight: 600; margin-top: 14px; }

    :host(.featured) {
      display: grid; grid-template-columns: 1.1fr 1fr; gap: 40px;
      padding: clamp(28px, 5vw, 64px);
      background: radial-gradient(120% 180% at 100% 0, #6a1d8e 0, #2a1467 42%, #12104a 100%);
    }
    :host(.featured) h3 { font-size: clamp(2.4rem, 6.2vw, 4.6rem); font-stretch: 122%; font-weight: 750; letter-spacing: -.03em; line-height: 1; }
    :host(.featured) .body { color: #e3e1f3; font-size: 1.125rem; }
    :host(.featured) li { border-color: #ffffff66; }
    @media (max-width: 760px) { :host(.featured) { grid-template-columns: minmax(0, 1fr); gap: 24px; } }
  `,
})
export class ProjectCard {
  protected readonly i = inject(I18n);
  readonly project = input.required<Project>();
  readonly featured = input(false);
}
