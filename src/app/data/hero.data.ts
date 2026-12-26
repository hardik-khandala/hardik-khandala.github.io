import { HeroData } from '../core/models/hero.model';

export const HERO_DATA: HeroData = {
  locationStatus: 'Ahmedabad, India · Open to work',
  name:           'Hardik Khandala',
  role:           'Software Engineer',
  description:    'I build AI agents and web applications. Most recently, I shipped InstaBuild360, a 3D metal building configurator with a real-time LangChain voice pipeline.',
  cta: {
    primary:   { label: 'View My Work', url: '#work' },
    secondary: { label: 'View Resume',  url: 'https://drive.google.com/file/d/1iXEb9eJZaLS6ulNRyi-DmUz7OUH2w7MR/view?usp=drive_link' },
  },
  social: [
    { label: 'GitHub',   url: 'https://github.com/hardik-khandala'      },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/hardik-khandala' },
    { label: 'Twitter',  url: 'https://twitter.com/hardik_khandala'     },
  ],
};
