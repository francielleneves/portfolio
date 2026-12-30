import { Component, inject, signal } from '@angular/core';
import { I18n, Text } from '../core/i18n';

@Component({
  selector: 'app-header',
  host: { '(document:keydown.escape)': 'open.set(false)' },
  template: `
    <header>
      <div class="wrap bar">
        <a class="name" href="#inicio">Franciele Neves</a>
        <button class="menu" type="button" [attr.aria-expanded]="open()" aria-controls="nav" (click)="open.set(!open())">
          {{ open() ? i.t({ pt: 'Fechar', en: 'Close' }) : 'Menu' }}
        </button>
        <nav id="nav" [class.open]="open()" [attr.aria-label]="i.t({ pt: 'Seções', en: 'Sections' })">
          @for (item of links; track item.href) {
            <a [href]="item.href" (click)="open.set(false)">{{ i.t(item.label) }}</a>
          }
        </nav>
        <div class="langs" role="group" aria-label="Idioma / Language">
          <button type="button" lang="pt-BR" aria-label="Português" [attr.aria-pressed]="i.lang() === 'pt'" (click)="i.use('pt')">PT</button>
          <button type="button" lang="en" aria-label="English" [attr.aria-pressed]="i.lang() === 'en'" (click)="i.use('en')">EN</button>
        </div>
      </div>
    </header>
  `,
  styles: `
    :host { position: sticky; top: 0; z-index: 10; display: block; }
    header { background: var(--bg); border-bottom: 1px solid var(--line); }
    .bar { display: flex; align-items: center; gap: 24px; min-height: 64px; position: relative; }
    .name { color: var(--ink); font-weight: 700; font-stretch: 112%; text-decoration: none; margin-right: auto; white-space: nowrap; }
    nav { display: flex; gap: 22px; }
    nav a { display: inline-flex; align-items: center; min-height: 44px; font-size: .9688rem; text-decoration: none; }
    nav a:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 7px; text-decoration-color: var(--violet); text-decoration-thickness: 2px; }
    button { min-width: 44px; min-height: 44px; border: 0; background: none; color: var(--soft); font: inherit; font-size: .9375rem; font-weight: 600; cursor: pointer; }
    button:hover { color: var(--ink); }
    .langs { display: flex; }
    [aria-pressed=true] { color: var(--ink); text-decoration: underline; text-decoration-color: var(--pink); text-decoration-thickness: 2px; text-underline-offset: 7px; }
    .menu { display: none; }
    @media (max-width: 960px) {
      .bar { gap: 10px; }
      .menu { display: block; order: 3; color: var(--ink); }
      nav { display: none; position: absolute; top: 100%; left: -20px; right: -20px; flex-direction: column; gap: 0; padding: 10px 20px 22px; background: var(--bg); border-bottom: 1px solid var(--line); }
      nav.open { display: flex; }
      nav a { min-height: 50px; font-size: 1.125rem; color: var(--ink); }
    }
  `,
})
export class Header {
  protected readonly i = inject(I18n);
  protected readonly open = signal(false);
  protected readonly links: { label: Text; href: string }[] = [
    { label: { pt: 'Experiência', en: 'Experience' }, href: '#experiencia' },
    { label: 'Tech Stack', href: '#stack' },
    { label: { pt: 'Projetos', en: 'Projects' }, href: '#projetos' },
    { label: { pt: 'Formação', en: 'Education' }, href: '#formacao' },
    { label: { pt: 'Competências', en: 'Skills' }, href: '#competencias' },
    { label: { pt: 'Contato', en: 'Contact' }, href: '#contato' },
  ];
}
