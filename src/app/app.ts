import { Component } from '@angular/core';
import { Contact } from './sections/contact';
import { Education } from './sections/education';
import { Experience } from './sections/experience';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Projects } from './sections/projects';
import { Skills } from './sections/skills';
import { TechStack } from './sections/tech-stack';
import { CursorTrail } from './ui/cursor-trail';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Experience, TechStack, Projects, Education, Skills, Contact, CursorTrail],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-experience />
      <app-tech-stack />
      <app-projects />
      <app-education />
      <app-skills />
    </main>
    <app-contact />
    <app-cursor-trail />
  `,
})
export class App {}
