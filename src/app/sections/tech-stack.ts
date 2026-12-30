import { Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { stack } from '../data/stack';
import { ToolLogo } from '../ui/tool-logo';

@Component({
  selector: 'app-tech-stack',
  imports: [ToolLogo],
  template: `
    <section id="stack" class="band night">
      <div class="wrap">
        <h2>Tech Stack</h2>
        @for (group of stack; track $index) {
          <div class="row" [style.--c]="color($index)">
            <h3>{{ i.t(group.title) }}</h3>
            <div>
              <ul class="tools">
                @for (tool of group.tools; track tool.icon) {
                  <li><app-tool-logo [tool]="tool" /></li>
                }
              </ul>
              @if (group.topics; as topics) {
                <ul class="topics">
                  @for (topic of topics; track $index) { <li>{{ i.t(topic) }}</li> }
                </ul>
              }
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    h2 { font-size: clamp(2.8rem, 9vw, 6.4rem); font-stretch: 125%; font-weight: 780; letter-spacing: -.045em; line-height: .95; margin-bottom: clamp(28px, 4vw, 48px); }
    .row { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 24px 40px; padding-block: 34px; border-top: 1px solid #2c2a63; }
    h3 { color: var(--c); padding-top: 28px; }
    .tools { display: grid; grid-template-columns: repeat(auto-fill, 100px); gap: 28px 18px; }
    .topics { display: flex; flex-wrap: wrap; gap: 8px 10px; margin-top: 26px; }
    .topics li { padding: 5px 14px; border-radius: 99px; background: #1b1a52; color: var(--ink); font-size: .9375rem; }
    @media (max-width: 760px) {
      .row { grid-template-columns: minmax(0, 1fr); }
      h3 { padding-top: 0; }
    }
    @media (max-width: 600px) { .tools { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 22px 8px; } }
  `,
})
export class TechStack {
  protected readonly i = inject(I18n);
  protected readonly stack = stack;

  /** Cada categoria avança um passo do azul ao rosa, como no anel da foto. */
  protected color(index: number): string {
    const position = (index / Math.max(1, stack.length - 1)) * 2;
    return position <= 1
      ? `color-mix(in oklab, var(--violet) ${position * 100}%, var(--blue))`
      : `color-mix(in oklab, var(--pink) ${(position - 1) * 100}%, var(--violet))`;
  }
}
