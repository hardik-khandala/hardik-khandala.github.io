import { NavLink } from '../core/models/nav-link.model';
import { Section } from '../core/enums/section.enum';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home',  section: Section.Home  },
  { label: 'About', section: Section.About },
  { label: 'Work',  section: Section.Work  },
];
