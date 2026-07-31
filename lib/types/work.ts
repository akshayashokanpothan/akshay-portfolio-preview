export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  role?: string;
  timeline?: string;
  impact?: string;
  href?: string;
  external?: boolean;
  featured?: boolean;
  tag: string;
  illustration?: "sbi" | "quickbot" | "behance";
  thumbnail?: string;
  thumbnailAlt?: string;
  ctaLabel?: string;
}

export interface AIProduct {
  id: string;
  heroContent: {
    title: string;
    tagline: string;
    role: string;
    status: string;
  };
  overview: {
    description: string;
    problem?: string;
    solution?: string;
  };
  metrics: {
    label: string;
    subtitle: string;
  }[];
  technologies: string[];
  contributions: string[];
  timeline?: string;
  videoUrl?: string;
  posterUrl?: string;
  gallery?: string[];
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
}
