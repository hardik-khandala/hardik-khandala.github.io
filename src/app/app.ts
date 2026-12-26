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
      let target = window.location.hash.replace('#', '') as Section;
      try {
        const stored = sessionStorage.getItem('gh_redirect_section');
        if (stored) {
          sessionStorage.removeItem('gh_redirect_section');
          if (!target) {
            target = stored as Section;
          }
        }
      } catch {
        // Ignore storage access errors in restricted contexts.
      }
      const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      if (pathname && pathname !== '/index.html') {
        const segment = pathname.split('/').pop();
        if (!target && (segment === Section.About || segment === Section.Work)) {
          target = segment;
        }
        window.history.replaceState(null, '', '/' + (target ? `#${target}` : ''));
      }

      if (target === Section.About || target === Section.Work) {
        this.sectionNavigation.scrollTo(target);
      }
    });
  }
}
