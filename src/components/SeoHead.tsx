import { useEffect } from 'react';
import { ROUTE_SEO, SITE_CONFIG, type RouteSeoMeta } from '../config/site';

interface SeoHeadProps {
  route: RouteSeoMeta['path'];
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function buildStructuredData(route: RouteSeoMeta['path']) {
  const meta = ROUTE_SEO[route];
  const canonicalUrl = `${SITE_CONFIG.domain}${route === '/' ? '/' : route}`;

  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    telephone: SITE_CONFIG.telephoneE164,
    description: SITE_CONFIG.positioning,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '187 Albertina Sisulu, Doornfontein',
      addressLocality: 'Johannesburg',
      postalCode: '2094',
      addressCountry: 'ZA',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: SITE_CONFIG.telephoneE164,
        email: SITE_CONFIG.emails.sales,
        areaServed: 'ZA',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'technical support',
        telephone: SITE_CONFIG.telephoneE164,
        email: SITE_CONFIG.emails.support,
        areaServed: 'ZA',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'billing support',
        telephone: SITE_CONFIG.telephoneE164,
        email: SITE_CONFIG.emails.accounts,
        areaServed: 'ZA',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: SITE_CONFIG.telephoneE164,
        email: SITE_CONFIG.emails.general,
        areaServed: 'ZA',
      },
    ],
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.domain}/#website`,
    url: SITE_CONFIG.domain,
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    inLanguage: 'en-ZA',
    publisher: {
      '@id': `${SITE_CONFIG.domain}/#organization`,
    },
  };

  const breadcrumbItems =
    route === '/'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_CONFIG.domain}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_CONFIG.domain}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.breadcrumbLabel,
            item: canonicalUrl,
          },
        ];

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbItems,
  };

  const graph: Record<string, unknown>[] = [organization, website, breadcrumbList];

  if (route === '/services') {
    graph.push({
      '@type': 'Service',
      '@id': `${SITE_CONFIG.domain}/services#service`,
      name: 'Business VoIP Phone Systems and Cloud PBX',
      serviceType: 'Business communications, VoIP, Cloud PBX, Microsoft Teams voice and connectivity',
      provider: {
        '@id': `${SITE_CONFIG.domain}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'South Africa',
      },
      description: meta.description,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function SeoHead({ route }: SeoHeadProps) {
  useEffect(() => {
    const meta = ROUTE_SEO[route];
    const canonicalUrl = `${SITE_CONFIG.domain}${route === '/' ? '/' : route}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:locale', 'en_ZA');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    const scriptId = 'lonkatech-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildStructuredData(route));
  }, [route]);

  return null;
}
