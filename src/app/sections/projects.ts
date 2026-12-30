import { Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { projects, repoGroups } from '../data/projects';
import { ProjectCard } from '../ui/project-card';
import { RepoList } from '../ui/repo-list';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard, RepoList],
  template: `
    <section id="projetos" class="wrap band">
      <h2 class="title">{{ i.t({ pt: 'Projetos em Destaque', en: 'Featured Projects' }) }}</h2>
      <div class="grid">
        @for (project of projects; track $index) {
          <app-project-card [project]="project" [featured]="$first" />
        }
      </div>
      <h2 class="more">{{ i.t({ pt: 'Mais projetos', en: 'More projects' }) }}</h2>
      @for (group of repoGroups; track $index) {
        <app-repo-list [group]="group" />
      }
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr)); gap: 20px; }
    .more { margin: clamp(56px, 8vw, 88px) 0 28px; font-size: clamp(1.6rem, 3vw, 2.2rem); }
    .featured { grid-column: 1 / -1; }
  `,
})
export class Projects {
  protected readonly i = inject(I18n);
  protected readonly projects = projects;
  protected readonly repoGroups = repoGroups;
}
