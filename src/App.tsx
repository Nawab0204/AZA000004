import React, { useEffect, useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { ServicePage } from './pages/ServicePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { FaqsPage } from './pages/FaqsPage';
import { BlogsPage } from './pages/BlogsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPages';
import { BrandInstallationPage } from './pages/BrandInstallationPage';
import { BRAND_NAME, CONTACT_INFO, FAQ_ITEMS, PAGE_SEO, SOCIAL_LINKS } from './data/siteData';
import {
  BRAND_PAGES_BY_ROUTE,
  BRAND_ROUTE_SET,
  BRAND_SEO_MAP,
} from './data/brandPagesData';
import type { BrandInstallationRoute, PageRoute, PageSEO } from './types';

const CORE_ROUTES: PageRoute[] = [
  '/',
  '/kitchens',
  '/bedrooms',
  '/wardrobes',
  '/media-walls',
  '/projects',
  '/about',
  '/faqs',
  '/blogs',
  '/contact',
  '/privacy-policy',
  '/cookie-policy',
  '/terms-and-conditions',
  '/warranty',
];

const VALID_ROUTES = new Set<PageRoute>([...CORE_ROUTES, ...BRAND_ROUTE_SET]);

function normalizePath(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

function getSeoForRoute(route: PageRoute): PageSEO {
  if (BRAND_ROUTE_SET.has(route as BrandInstallationRoute)) {
    return BRAND_SEO_MAP[route as BrandInstallationRoute];
  }
  return PAGE_SEO[route as Exclude<PageRoute, BrandInstallationRoute>];
}

function updateMetaTag(
  selector: string,
  content: string,
  attrName: 'name' | 'property' = 'name',
  attrVal?: string
) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag && attrVal) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrVal);
    document.head.appendChild(tag);
  }
  if (tag) {
    tag.setAttribute('content', content);
  }
}

export const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const navigate = useCallback((route: PageRoute, hash?: string) => {
    const cleanTarget = route === '/' ? '/' : route.replace(/\/+$/, '');
    const fullTarget = hash ? `${cleanTarget}#${hash}` : cleanTarget;
    if (`${window.location.pathname}${window.location.hash}` !== fullTarget) {
      window.history.pushState({ route: cleanTarget }, '', fullTarget);
    }
    setCurrentRoute(cleanTarget as PageRoute);
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  // Sync dynamic SEO titles, descriptions, canonical URLs, OpenGraph, and Schema.org @graph
  useEffect(() => {
    const seo = getSeoForRoute(currentRoute);
    document.title = seo.title;

    const origin = window.location.origin;
    const canonicalUrl = origin + (currentRoute === '/' ? '/' : currentRoute);

    updateMetaTag('meta[name="description"]', seo.description, 'name', 'description');
    updateMetaTag('meta[property="og:title"]', seo.title, 'property', 'og:title');
    updateMetaTag('meta[property="og:description"]', seo.description, 'property', 'og:description');
    updateMetaTag('meta[property="og:url"]', canonicalUrl, 'property', 'og:url');
    updateMetaTag('meta[name="twitter:title"]', seo.title, 'name', 'twitter:title');
    updateMetaTag('meta[name="twitter:description"]', seo.description, 'name', 'twitter:description');

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const schemaId = 'aza-structured-data';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const isBrandRoute = BRAND_ROUTE_SET.has(currentRoute as BrandInstallationRoute);
    const brandData = isBrandRoute
      ? BRAND_PAGES_BY_ROUTE[currentRoute as BrandInstallationRoute]
      : null;

    const businessId = `${origin}/#business`;

    const graphNodes: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: BRAND_NAME,
      },
      {
        '@type': 'HomeAndConstructionBusiness',
        '@id': businessId,
        name: BRAND_NAME,
        url: origin,
        telephone: '+447883758995',
        email: CONTACT_INFO.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Birmingham',
          addressRegion: 'West Midlands',
          addressCountry: 'GB',
        },
        areaServed: [
          'Birmingham',
          'Solihull',
          'Sutton Coldfield',
          'Wolverhampton',
          'Walsall',
          'Coventry',
          'West Midlands',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '17:00',
          },
        ],
        sameAs: [
          ...SOCIAL_LINKS.map((s) => s.url),
          'https://share.google/fXCYULYnfRZOshs4C',
        ],
      },
      {
        '@type': seo.schemaType === 'Service' ? 'WebPage' : seo.schemaType ?? 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': businessId },
      },
    ];

    // BreadcrumbList for interior routes
    if (currentRoute !== '/') {
      const items: { '@type': string; position: number; name: string; item: string }[] = [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${origin}/`,
        },
      ];

      if (brandData) {
        items.push({
          '@type': 'ListItem',
          position: 2,
          name: 'Kitchens',
          item: `${origin}/kitchens`,
        });
        items.push({
          '@type': 'ListItem',
          position: 3,
          name: `${brandData.brandName} Kitchen Installation`,
          item: canonicalUrl,
        });
      } else {
        items.push({
          '@type': 'ListItem',
          position: 2,
          name: seo.title.split('|')[0].trim(),
          item: canonicalUrl,
        });
      }

      graphNodes.push({
        '@type': 'BreadcrumbList',
        itemListElement: items,
      });
    }

    // Service Schema on Kitchens & Brand Pages
    if (currentRoute === '/kitchens' || brandData) {
      graphNodes.push({
        '@type': 'Service',
        name: brandData
          ? `${brandData.brandName} Kitchen Installation`
          : 'Bespoke Fitted Kitchens & Kitchen Installation',
        serviceType: brandData
          ? `Independent kitchen installation for kitchens supplied by ${brandData.brandName}`
          : 'Kitchen installation, cabinetry fitting, islands, worktops, and fitted interiors',
        provider: { '@id': businessId },
        areaServed: 'Birmingham and the Midlands',
        description: seo.description,
      });
    }

    // FAQPage Schema on /faqs and dedicated Brand Pages
    if (currentRoute === '/faqs') {
      graphNodes.push({
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    } else if (brandData) {
      graphNodes.push({
        '@type': 'FAQPage',
        mainEntity: brandData.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphNodes,
    });
  }, [currentRoute]);

  const renderPage = () => {
    if (BRAND_ROUTE_SET.has(currentRoute as BrandInstallationRoute)) {
      return (
        <BrandInstallationPage
          route={currentRoute as BrandInstallationRoute}
          onNavigate={navigate}
        />
      );
    }

    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/kitchens':
        return <ServicePage serviceKey="kitchens" onNavigate={navigate} />;
      case '/bedrooms':
        return <ServicePage serviceKey="bedrooms" onNavigate={navigate} />;
      case '/wardrobes':
        return <ServicePage serviceKey="wardrobes" onNavigate={navigate} />;
      case '/media-walls':
        return <ServicePage serviceKey="media-walls" onNavigate={navigate} />;
      case '/projects':
        return <ProjectsPage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/faqs':
        return <FaqsPage onNavigate={navigate} />;
      case '/blogs':
        return <BlogsPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
      case '/cookie-policy':
      case '/terms-and-conditions':
      case '/warranty':
        return <LegalPage route={currentRoute} onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      {quotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 bg-[#FFF8EB] border-b border-[#E5C99B] px-4 py-2.5 text-xs sm:text-sm text-[#1C1917] flex flex-wrap items-center justify-between gap-3"
        >
          <p className="leading-snug">
            The free Google Maps Platform API key daily request quota has been reached for live review fetching.{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#9A5B13] underline underline-offset-2"
            >
              Learn more
            </a>
          </p>
          <button
            type="button"
            onClick={() => setQuotaExceeded(false)}
            className="px-3 py-1 bg-white border border-[#E5DFD7] rounded-md text-xs font-semibold hover:bg-[#F3EFEA] transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}

      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <WhatsAppButton />
      <CookieBanner onNavigate={navigate} />
    </div>
  );
};

export default App;
