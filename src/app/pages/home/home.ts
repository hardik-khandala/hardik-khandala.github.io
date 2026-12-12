import { Component, inject } from '@angular/core';
import { HERO_DATA } from '../../data/hero.data';
import { SectionNavigation } from '../../core/services/section-navigation';
import { Section } from '../../core/enums/section.enum';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly sectionNavigation = inject(SectionNavigation);
  readonly hero = HERO_DATA;

  /** Scrolls smoothly to the work section without triggering router navigation. */
  scrollToWork(event: Event): void {
    event.preventDefault();
    this.sectionNavigation.scrollTo(Section.Work);
  }
}
