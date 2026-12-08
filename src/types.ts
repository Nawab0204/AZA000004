export type BrandInstallationRoute =
  | '/wren-kitchen-installation'
  | '/wickes-kitchen-installation'
  | '/b-and-q-kitchen-installation'
  | '/magnet-kitchen-installation'
  | '/howdens-kitchen-installation'
  | '/nobilia-kitchen-installation'
  | '/schmidt-kitchen-installation';

export type PageRoute =
  | '/'
  | '/kitchens'
  | '/bedrooms'
  | '/wardrobes'
  | '/media-walls'
  | '/projects'
  | '/about'
  | '/faqs'
  | '/blogs'
  | '/contact'
  | '/privacy-policy'
  | '/cookie-policy'
  | '/terms-and-conditions'
  | '/warranty'
  | BrandInstallationRoute;

export type BlogCategory =
  | 'All'
  | 'Kitchen Planning'
  | 'Brands & Buying'
  | 'Bedroom & Wardrobe Guides'
  | 'Media Walls & Joinery'
  | 'Care & Aftercare';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'All'>;
  publishedDate: string;
  readTime: string;
  summary: string;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface PageSEO {
  title: string;
  description: string;
  schemaType?: 'WebPage' | 'FAQPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'Service';
}

export interface BrandShowcaseItem {
  id: string;
  brandName: string;
  shortName: string;
  route: BrandInstallationRoute;
  logoSrc: string;
  logoAlt: string;
  officialUrl: string;
  originNote: string;
  tagline: string;
}

export interface BrandServiceHighlight {
  title: string;
  detail: string;
}

export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface BrandPageData {
  id: string;
  brandName: string;
  route: BrandInstallationRoute;
  logoSrc: string;
  logoAlt: string;
  officialUrl: string;
  seo: PageSEO;
  heroEyebrow: string;
  h1: string;
  heroLead: string;
  heroImage: string;
  heroImageAlt: string;
  introHeading: string;
  introParagraphs: string[];
  brandOverviewHeading: string;
  brandOverviewParagraphs: string[];
  brandRanges: {
    name: string;
    notes: string;
  }[];
  servicesHeading: string;
  servicesIntro: string;
  services: BrandServiceHighlight[];
  galleryHeading: string;
  galleryIntro: string;
  galleryItems: ProductGalleryItem[];
  processHeading: string;
  processIntro: string;
  processSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  trustHeading: string;
  trustPoints: {
    title: string;
    detail: string;
  }[];
  faqs: BrandFaqItem[];
  ctaHeading: string;
  ctaBody: string;
}

export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorUri?: string;
  authorPhotoUri?: string;
  rating: number;
  text: string;
  relativePublishTimeDescription?: string;
  publishTime?: string;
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
  primaryLabel?: string;
  alternateImage?: string;
  alternateImageAlt?: string;
  alternateLabel?: string;
  catalogBadge?: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitleTag: string;
  badges: {
    category: string;
    layout: string;
    finish: string;
    services: string;
  };
  challenge: string;
  solution: string;
  specs: {
    label: string;
    value: string;
  }[];
  coverImage?: string;
  coverImageAlt?: string;
  secondaryCoverImage?: string;
  secondaryCoverAlt?: string;
  alternateToggleImage?: string;
  alternateToggleAlt?: string;
  videos: {
    id: string;
    label: string;
    caption?: string;
    videoSrc: string;
  }[];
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

export interface VideoShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  duration: string;
  orientation: 'landscape' | 'portrait';
  summary: string;
  finishPalette: string;
  videoSrc: string;
}
