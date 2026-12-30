import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { I18n } from '../core/i18n';
import { Certificate, certificates, degrees } from '../data/education';

@Component({
  selector: 'app-education',
  template: `
    <section id="formacao" class="wrap band">
      <h2 class="title">{{ i.t({ pt: 'Formação e Certificações', en: 'Education and Certifications' }) }}</h2>
      <div class="degrees">
        @for (degree of degrees; track degree.school) {
          <article>
            <p class="school">{{ degree.school }}</p>
            <h3>{{ i.t(degree.title) }}</h3>
            <p>{{ i.t(degree.status) }}</p>
          </article>
        }
      </div>

      <h3 class="sub">{{ i.t({ pt: 'Cursos e certificados', en: 'Courses and certificates' }) }}</h3>
      <ul>
        @for (cert of certificates; track $index) {
          <li>
            <div class="cert">
              <p class="course">{{ i.t(cert.title) }}</p>
              @if (cert.detail; as detail) { <p>{{ i.t(detail) }}</p> }
            </div>
            @if (cert.image) {
              <button class="link" type="button" (click)="show(cert)">{{ i.t({ pt: 'Ver imagem', en: 'View image' }) }}</button>
            }
            @if (cert.url) {
              <a class="link" [href]="cert.url" target="_blank" rel="noopener noreferrer">{{ i.t({ pt: 'Validar', en: 'Verify' }) }}</a>
            }
          </li>
        }
      </ul>

      <dialog #viewer aria-labelledby="cert-title">
        @if (current(); as cert) {
          <h3 id="cert-title">{{ i.t(cert.title) }}</h3>
          <img [src]="cert.image" [alt]="i.t(cert.title)" />
        }
        <button class="btn" type="button" (click)="viewer.close()">{{ i.t({ pt: 'Fechar', en: 'Close' }) }}</button>
      </dialog>
    </section>
  `,
  styles: `
    section { padding-top: 0; }
    .degrees { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 40px 56px; }
    .school { color: var(--violet); font-size: clamp(2.6rem, 6vw, 4.2rem); font-weight: 760; font-stretch: 122%; line-height: 1; letter-spacing: -.035em; margin-bottom: 16px; }
    article h3 { margin-bottom: 4px; }
    .sub { margin-top: 64px; }
    ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); column-gap: 56px; margin-top: 14px; }
    li { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 2px 18px; min-height: 60px; padding-block: 14px; border-bottom: 1px solid var(--line); font-size: .9688rem; }
    .cert { margin-right: auto; }
    .course { color: var(--ink); font-size: 1.0625rem; font-weight: 550; }
    button.link { min-height: 44px; padding: 0; border: 0; background: none; font: inherit; font-weight: 600; text-decoration-line: underline; cursor: pointer; }
    dialog { width: min(900px, 100% - 32px); padding: 24px; border: 1px solid var(--line); border-radius: 6px; background: var(--raised); color: var(--soft); }
    dialog::backdrop { background: #04031acc; }
    dialog img { width: 100%; margin-block: 18px; }
  `,
})
export class Education {
  protected readonly i = inject(I18n);
  protected readonly degrees = degrees;
  protected readonly certificates = certificates;
  protected readonly current = signal<Certificate | null>(null);
  private readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');

  protected show(cert: Certificate): void {
    this.current.set(cert);
    this.viewer().nativeElement.showModal();
  }
}
