import { afterNextRender, Component, inject, signal } from '@angular/core';
import { Navbar } from './core/components/navbar/navbar';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Workspace } from './pages/workspace/workspace';
import { SectionNavigation } from './core/services/section-navigation';
import { Section } from './core/enums/section.enum';

@Component({
  selector: 'app-root',
  imports: [Navbar, Home, About, Workspace],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('myPortfolio');
  private readonly sectionNavigation = inject(SectionNavigation);

  constructor() {
    afterNextRender(() => {
      const hash = window.location.hash.replace('#', '') as Section;
      if (hash === Section.About || hash === Section.Work) {
        this.sectionNavigation.scrollTo(hash);
      }
    });
  }
}
