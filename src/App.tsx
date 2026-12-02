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
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPages';
import { BRAND_NAME, FAQ_ITEMS, PAGE_SEO } from './data/siteData';
import type { PageRoute } from './types';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/kitchens',
  '/bedrooms',
  '/wardrobes',
  '/media-walls',
  '/projects',
  '/about',
  '/faqs',
  '/contact',
  '/privacy-policy',
  '/cookie-policy',
  '/terms-and-conditions',
  '/warranty',
]);

function normalizePath(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

function updateMetaTag(selector: string, content: string, attrName: 'name' | 'property' = 'name', attrVal?: string) {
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

  const navigate = useCallback((route: PageRoute) => {
    if (window.location.pathname !== route) {
      window.history.pushState({ route }, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync dynamic SEO page titles, descriptions, canonical URLs, and structured JSON-LD
  useEffect(() => {
    const seo = PAGE_SEO[currentRoute];
    document.title = seo.title;

    updateMetaTag('meta[name="description"]', seo.description, 'name', 'description');
    updateMetaTag('meta[property="og:title"]', seo.title, 'property', 'og:title');
    updateMetaTag('meta[property="og:description"]', seo.description, 'property', 'og:description');
    updateMetaTag('meta[name="twitter:title"]', seo.title, 'name', 'twitter:title');
    updateMetaTag('meta[name="twitter:description"]', seo.description, 'name', 'twitter:description');

    const canonicalUrl = window.location.origin + currentRoute;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Structured Data (Schema.org) without any invented claims
    const schemaId = 'aza-structured-data';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredData =
      currentRoute === '/faqs'
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            name: seo.title,
            description: seo.description,
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          }
        : {
            '@context': 'https://schema.org',
            '@type': seo.schemaType ?? 'WebPage',
            name: seo.title,
            description: seo.description,
            url: canonicalUrl,
            publisher: {
              '@type': 'Organization',
              name: BRAND_NAME,
            },
          };

    scriptEl.textContent = JSON.stringify(structuredData);
  }, [currentRoute]);

  const renderPage = () => {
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
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
      case '/cookie-policy':
      case '/terms-and-conditions':
      case '/warranty':
        return <LegalPage route={currentRoute} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <WhatsAppButton />
      <CookieBanner onNavigate={navigate} />
    </div>
  );
};

export default App;
