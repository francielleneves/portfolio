import { Component, inject, input } from '@angular/core';
import { I18n } from '../core/i18n';
import { RepoGroup } from '../data/projects';

/** Lista de repositórios de um assunto, no estilo da página do GitHub. */
@Component({
  selector: 'app-repo-list',
  template: `
    <div class="intro">
      <h3>{{ i.t(group().title) }}</h3>
      <p>{{ i.t(group().description) }}</p>
    </div>
    <ul>
      @for (repo of group().repos; track $index) {
        <li>
          @if (repo.github) {
            <a class="link" [href]="repo.github" target="_blank" rel="noopener noreferrer">{{ i.t(repo.title) }}</a>
          } @else {
            <p class="name">{{ i.t(repo.title) }}</p>
          }
          <p>{{ i.t(repo.description) }}</p>
          <p class="language" [attr.data-language]="repo.language">{{ repo.language }}</p>
        </li>
      }
    </ul>
  `,
  styles: `
    :host { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr); gap: 20px 56px; padding-block: 44px; border-top: 1px solid var(--line); }
    h3 { margin-bottom: 10px; }
    .intro { font-size: .9688rem; }
    ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 40px; }
    li { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; font-size: .9688rem; line-height: 1.5; }
    .link, .name { font-size: 1.0625rem; }
    .name { color: var(--ink); font-weight: 600; }
    .language { display: flex; align-items: center; gap: 8px; margin-top: 3px; font-size: .875rem; }
    .language::before { content: ''; width: 11px; height: 11px; border-radius: 50%; background: var(--dot, var(--soft)); }
    [data-language=JavaScript] { --dot: #f1e05a; }
    [data-language=TypeScript] { --dot: #4b94e6; }
    [data-language=Python] { --dot: #5f9fd8; }
    [data-language=HTML] { --dot: #e8643c; }
    [data-language=n8n] { --dot: #ea4b71; }
    @media (max-width: 860px) { :host { grid-template-columns: minmax(0, 1fr); gap: 28px; } }
    @media (max-width: 560px) { ul { grid-template-columns: minmax(0, 1fr); gap: 26px; } }
  `,
})
export class RepoList {
  protected readonly i = inject(I18n);
  readonly group = input.required<RepoGroup>();
}
