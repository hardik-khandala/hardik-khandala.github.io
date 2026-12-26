import { Component, inject } from '@angular/core';
import { SectionNavigation } from '../../services/section-navigation';
import { Section } from '../../enums/section.enum';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly sectionNavigation = inject(SectionNavigation);

  readonly homeSection = Section.Home;

  /** Prevents the default anchor jump and scrolls to the section smoothly. */
  scrollTo(section: Section, event: Event): void {
    event.preventDefault();
    this.sectionNavigation.scrollTo(section);
  }
}
