import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export type Lang = 'pt' | 'en';
/** Texto igual nos dois idiomas (string) ou traduzido. */
export type Text = string | Record<Lang, string>;

const KEY = 'portfolio-lang';

/** Guarda o idioma atual. Use ?lang=en no endereço para abrir direto em inglês. */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.initial());

  constructor() {
    effect(() => {
      this.doc.documentElement.lang = this.lang() === 'pt' ? 'pt-BR' : 'en';
    });
  }

  t(text: Text): string {
    return typeof text === 'string' ? text : text[this.lang()];
  }

  use(lang: Lang): void {
    this.lang.set(lang);
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      // Armazenamento bloqueado: o idioma vale só para esta visita.
    }
  }

  private initial(): Lang {
    const fromUrl = new URLSearchParams(this.doc.location.search).get('lang');
    if (fromUrl === 'pt' || fromUrl === 'en') return fromUrl;
    try {
      return localStorage.getItem(KEY) === 'en' ? 'en' : 'pt';
    } catch {
      return 'pt';
    }
  }
}
