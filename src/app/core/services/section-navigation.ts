import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Section } from '../enums/section.enum';

@Injectable({
  providedIn: 'root',
})
export class SectionNavigation {
  private readonly document = inject(DOCUMENT);

  /** Smoothly scrolls the section with the given id into view. */
  scrollTo(section: Section): void {
    const reducedMotion =
      this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;

    this.document.getElementById(section)?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}
