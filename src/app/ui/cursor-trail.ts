import { Component, DOCUMENT, DestroyRef, ElementRef, afterNextRender, inject, viewChildren } from '@angular/core';

/** AJUSTES DO RASTRO: tamanho, quantidade, duração (ms), cores e símbolos. */
const trail = {
  grid: 20,
  pool: 10,
  minLife: 100,
  maxLife: 400,
  blankChance: 0.3,
  colors: ['#45dcff', '#4f7dff', '#a08cff', '#d06bff', '#ff78ee'],
  glyphs: ['-', '/', ')', '.', '+', '=', '>', '<', '*', '&', '('],
};

const pick = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

/**
 * Rastro de blocos que segue o mouse, adaptado do cursor-trail (GitHub Universe).
 * Só reage ao mouse, não aparece sobre textos, links e botões,
 * e fica desligado para quem pede menos animação no sistema.
 */
@Component({
  selector: 'app-cursor-trail',
  host: { 'aria-hidden': 'true', '[style.--size.px]': 'size' },
  template: `
    @for (slot of slots; track slot) {
      <div #block class="block"><span></span></div>
    }
  `,
  styles: `
    :host { position: fixed; inset: 0; z-index: 5; overflow: hidden; pointer-events: none; }
    .block { position: absolute; top: 0; left: 0; width: var(--size); height: var(--size); }
    span {
      display: grid; place-items: center; width: 100%; height: 100%;
      color: #0b0d1a; font: 600 11px/1 ui-monospace, Consolas, monospace;
      transform: scale(0); transition: transform .1s cubic-bezier(.3, .41, .04, 1.01);
    }
    .on span { transform: scale(1); }
  `,
})
export class CursorTrail {
  protected readonly size = trail.grid;
  protected readonly slots = Array.from({ length: trail.pool }, (_, index) => index);

  private readonly doc = inject(DOCUMENT);
  private readonly blocks = viewChildren<ElementRef<HTMLElement>>('block');
  private readonly timers: ReturnType<typeof setTimeout>[] = [];
  private next = 0;
  private lastCell = '';

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const calm = matchMedia('(prefers-reduced-motion: reduce)');
      const move = (event: PointerEvent) => {
        if (event.pointerType === 'mouse' && !calm.matches && this.isFree(event.target)) {
          this.light(event.clientX, event.clientY);
        }
      };
      this.doc.addEventListener('pointermove', move, { passive: true });
      destroyRef.onDestroy(() => {
        this.doc.removeEventListener('pointermove', move);
        this.timers.forEach(clearTimeout);
      });
    });
  }

  /** Falso sobre links, botões, menu e elementos que só têm texto. */
  private isFree(target: EventTarget | null): boolean {
    if (!(target instanceof Element) || target.closest('a, button, input, dialog, header')) return false;
    return target.children.length > 0 || !target.textContent?.trim();
  }

  private light(mouseX: number, mouseY: number): void {
    const x = Math.floor(mouseX / trail.grid) * trail.grid;
    const y = Math.floor(mouseY / trail.grid) * trail.grid;
    const cell = `${x},${y}`;
    if (cell === this.lastCell) return;
    this.lastCell = cell;

    const slot = this.next;
    this.next = (slot + 1) % trail.pool;
    const block = this.blocks()[slot].nativeElement;
    const face = block.firstElementChild as HTMLElement;

    block.style.transform = `translate(${x}px, ${y}px)`;
    face.style.backgroundColor = pick(trail.colors);
    face.textContent = Math.random() < trail.blankChance ? '' : pick(trail.glyphs);
    block.classList.add('on');

    clearTimeout(this.timers[slot]);
    const life = trail.minLife + Math.random() * (trail.maxLife - trail.minLife);
    this.timers[slot] = setTimeout(() => block.classList.remove('on'), life);
  }
}
