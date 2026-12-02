export type PageRoute =
  | '/'
  | '/kitchens'
  | '/bedrooms'
  | '/wardrobes'
  | '/media-walls'
  | '/projects'
  | '/about'
  | '/faqs'
  | '/contact'
  | '/privacy-policy'
  | '/cookie-policy'
  | '/terms-and-conditions'
  | '/warranty';

export interface PageSEO {
  title: string;
  description: string;
  schemaType?: 'WebPage' | 'FAQPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}

export interface HeroSlide {
  id: string;
  categoryLabel: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  targetRoute: PageRoute;
}

export interface ServiceStyle {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface ProductGalleryItem {
  id: string;
  title: string;
  styleTag: string;
  filterGroup: string;
  finishSummary: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ServiceDetail {
  route: PageRoute;
  title: string;
  eyebrow: string;
  headline: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  planningGuideHeading: string;
  planningGuidePoints: {
    title: string;
    detail: string;
  }[];
  styles: ServiceStyle[];
  galleryHeading: string;
  galleryIntro: string;
  galleryFilters: string[];
  galleryItems: ProductGalleryItem[];
  materialConsiderations: {
    label: string;
    detail: string;
  }[];
  ctaHeading: string;
  ctaBody: string;
}

export type ProjectCategory =
  | 'All'
  | 'Kitchens'
  | 'Bedrooms'
  | 'Wardrobes'
  | 'Media Walls'
  | 'Utility & Commercial';

export interface ProjectShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  layoutNote: string;
  finishPalette: string;
  joineryHighlights: string[];
  image: string;
  imageAlt: string;
}

export type FaqCategory =
  | 'All'
  | 'Design & Consultation'
  | 'Kitchens'
  | 'Bedrooms & Wardrobes'
  | 'Media Walls'
  | 'Installation & Care';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export interface LightboxSlide {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  image: string;
  imageAlt: string;
}
