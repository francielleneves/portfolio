import { Component, inject, input } from '@angular/core';
import { I18n } from '../core/i18n';
import { Tool } from '../data/stack';

/** Logotipo em um anel que acende ao passar o mouse, como o anel da foto. */
@Component({
  selector: 'app-tool-logo',
  template: `
    <span class="disc"><img [src]="tool().icon" alt="" width="52" height="52" /></span>
    <span class="name">{{ i.t(tool().name) }}</span>
  `,
  styles: `
    :host { display: grid; justify-items: center; align-content: start; gap: 12px; text-align: center; }
    .disc {
      display: grid; place-items: center; width: 100px; height: 100px; border-radius: 50%;
      background: #12123d; border: 2px solid color-mix(in srgb, var(--c) 42%, transparent);
      transition: border-color .25s, box-shadow .25s;
    }
    img { width: 52px; height: 52px; object-fit: contain; border-radius: 8px; }
    .name { color: var(--ink); font-size: .9375rem; line-height: 1.25; }
    :host(:hover) .disc {
      border-color: var(--c);
      box-shadow: 0 0 22px -2px var(--c), inset 0 0 16px -6px var(--c);
    }
    @media (max-width: 600px) {
      .disc { width: 68px; height: 68px; }
      img { width: 34px; height: 34px; }
      .name { font-size: .8125rem; }
    }
  `,
})
export class ToolLogo {
  protected readonly i = inject(I18n);
  readonly tool = input.required<Tool>();
}
