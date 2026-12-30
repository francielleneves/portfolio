import { Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { pillars, profile } from '../data/profile';
import { ResumeButton } from '../ui/resume-button';

@Component({
  selector: 'app-hero',
  imports: [ResumeButton],
  template: `
    <section id="inicio" class="wrap hero">
      <div class="copy">
        <h1>{{ p.name }}</h1>
        <p class="headline">{{ i.t(p.headline) }}</p>
        <p class="intro">{{ i.t(p.intro) }}</p>
        <div class="actions">
          <a class="btn main" href="#contato">{{ i.t({ pt: 'Entrar em contato', en: 'Get in touch' }) }}</a>
          <app-resume-button />
        </div>
        <p class="available">{{ i.t(p.availability) }}</p>
      </div>
      <img
        class="photo" [src]="p.photo" [attr.srcset]="p.photoSmall + ' 560w, ' + p.photo + ' 1120w'"
        sizes="(max-width: 860px) 90vw, 600px" width="1120" height="1120" fetchpriority="high"
        [alt]="i.t({ pt: 'Franciele trabalhando em um notebook, dentro de um anel de luz azul e rosa', en: 'Franciele working on a laptop, inside a ring of blue and pink light' })"
      />
    </section>

    <section class="wrap about">
      <p class="goal">{{ i.t(p.goal) }}</p>
      <p class="background">{{ i.t(p.background) }}</p>
      <ul class="path">
        @for (item of pillars; track item.href) {
          <li [style.--c]="item.color">
            <a [href]="item.href">{{ i.t(item.title) }}</a>
            <p>{{ i.t(item.text) }}</p>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    .hero { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); align-items: center; gap: 24px; padding-block: clamp(16px, 3vw, 40px); }
    .copy { display: grid; gap: 22px; position: relative; z-index: 1; }
    h1 { font-size: clamp(2.6rem, 5.4vw, 4.5rem); line-height: 1; letter-spacing: -.035em; font-weight: 760; }
    .headline { color: var(--ink); font-size: clamp(1.1rem, 1.7vw, 1.3rem); font-weight: 550; line-height: 1.4; text-wrap: balance; }
    .intro { max-width: 58ch; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px; }
    .available { font-size: .9688rem; }
    /* A foto se dissolve no fundo: o anel de luz fica solto na página. */
    .photo {
      width: 100%; height: auto; aspect-ratio: 1;
      -webkit-mask: radial-gradient(circle closest-side, #000 87%, transparent 100%);
      mask: radial-gradient(circle closest-side, #000 87%, transparent 100%);
      animation: ignite 1.1s linear both;
    }
    /* O neon acende uma vez, ao abrir. */
    @keyframes ignite {
      0% { filter: brightness(.35); } 18% { filter: brightness(.95); } 26% { filter: brightness(.45); }
      46% { filter: brightness(1.1); } 56% { filter: brightness(.75); } 100% { filter: none; }
    }
    .about { display: grid; grid-template-columns: 1.6fr 1fr; gap: 32px 64px; align-items: end; padding-block: clamp(40px, 6vw, 72px) clamp(72px, 9vw, 112px); }
    .goal { color: var(--ink); font-size: clamp(1.35rem, 2.6vw, 1.95rem); line-height: 1.35; font-weight: 500; }
    .path { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; position: relative; padding-top: 38px; margin-top: 24px; }
    .path::before { content: ''; position: absolute; top: 7px; left: 0; right: 0; height: 3px; border-radius: 3px; background: var(--ring); }
    li { position: relative; }
    li::before { content: ''; position: absolute; top: -38px; left: 0; width: 17px; height: 17px; border-radius: 50%; background: var(--bg); border: 3px solid var(--c); box-shadow: 0 0 14px var(--c); }
    li a { display: inline-block; padding-block: 4px; color: var(--ink); font-size: 1.25rem; font-weight: 650; text-decoration-color: transparent; text-underline-offset: 6px; transition: text-decoration-color .2s; }
    li a:hover { text-decoration-color: var(--c); }
    @media (max-width: 860px) {
      .hero { grid-template-columns: minmax(0, 1fr); padding-top: 0; }
      .photo { order: -1; max-width: 520px; margin: 0 auto -8px; }
      .about { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 640px) {
      .path { grid-template-columns: minmax(0, 1fr); gap: 26px; padding: 0 0 0 36px; }
      .path::before { top: 8px; bottom: 30px; left: 7px; right: auto; width: 3px; height: auto; background: linear-gradient(var(--blue), var(--violet), var(--pink)); }
      li::before { top: 8px; left: -36px; }
    }
  `,
})
export class Hero {
  protected readonly i = inject(I18n);
  protected readonly p = profile;
  protected readonly pillars = pillars;
}
