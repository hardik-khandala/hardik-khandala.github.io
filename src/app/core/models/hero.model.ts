export interface HeroData {
  locationStatus: string;
  name:           string;
  role:           string;
  description:    string;
  cta: {
    primary:   CtaLink;
    secondary: CtaLink;
  };
  social: SocialLink[];
}

export interface CtaLink {
  label: string;
  url:   string;
}

export interface SocialLink {
  label: string;
  url:   string;
}
