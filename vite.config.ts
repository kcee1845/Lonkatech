import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    build: {
      outDir: 'dist',
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Emits route-specific static HTML shells for /, /about, /services, and /contact
      // so direct navigation, page refreshes, and crawlers receive exact SEO metadata.
      {
        name: 'emit-route-seo-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }

          const baseHtml = fs.readFileSync(indexPath, 'utf-8');
          const routes = [
            {
              route: '/',
              dir: '',
              title: 'Business VoIP & Communications South Africa | Lonkatech',
              description:
                'Explore business VoIP, cloud PBX and connectivity solutions with Lonkatech in Doornfontein, Johannesburg.',
              canonical: 'https://www.lonkatech.co.za/',
              breadcrumb: 'Home',
            },
            {
              route: '/about',
              dir: 'about',
              title: 'About Lonkatech | Business Communications Johannesburg',
              description:
                'Learn about Lonkatech, our purpose and our approach to business communications in South Africa.',
              canonical: 'https://www.lonkatech.co.za/about',
              breadcrumb: 'About Us',
            },
            {
              route: '/services',
              dir: 'services',
              title: 'Business VoIP Phone Systems & Cloud PBX | Lonkatech',
              description:
                'Explore business VoIP phone systems, hosted PBX, Teams voice and connectivity solutions for South African businesses.',
              canonical: 'https://www.lonkatech.co.za/services',
              breadcrumb: 'Services',
            },
            {
              route: '/contact',
              dir: 'contact',
              title: 'Contact Lonkatech | Sales, Support & Accounts',
              description:
                'Contact Lonkatech for business communications enquiries at 187 Albertina Sisulu, Doornfontein, Johannesburg, 2094.',
              canonical: 'https://www.lonkatech.co.za/contact',
              breadcrumb: 'Contact Us',
            },
            {
              route: '/privacy-policy',
              dir: 'privacy-policy',
              title: 'Privacy Policy | Lonkatech',
              description:
                'Provisional privacy and POPIA information notice for enquiries submitted through the Lonkatech website.',
              canonical: 'https://www.lonkatech.co.za/privacy-policy',
              breadcrumb: 'Privacy Policy',
            },
            {
              route: '/disclaimer',
              dir: 'disclaimer',
              title: 'Disclaimer | Lonkatech',
              description:
                'General website disclaimer regarding Lonkatech business communications solutions, service availability and quotations.',
              canonical: 'https://www.lonkatech.co.za/disclaimer',
              breadcrumb: 'Disclaimer',
            },
            {
              route: '/terms-of-use',
              dir: 'terms-of-use',
              title: 'Terms of Use | Lonkatech',
              description:
                'Website terms of use governing access to and enquiries through the Lonkatech website.',
              canonical: 'https://www.lonkatech.co.za/terms-of-use',
              breadcrumb: 'Terms of Use',
            },
          ];

          const escapeHtml = (value: string) =>
            value
              .replace(/&/g, '&amp;')
              .replace(/"/g, '&quot;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;');

          for (const item of routes) {
            const jsonLd: Record<string, unknown> = {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://www.lonkatech.co.za/#organization',
                  name: 'Lonkatech',
                  url: 'https://www.lonkatech.co.za',
                  telephone: '+27871527105',
                  description: 'Business VoIP, cloud communications and connectivity',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: '187 Albertina Sisulu, Doornfontein',
                    addressLocality: 'Johannesburg',
                    postalCode: '2094',
                    addressCountry: 'ZA',
                  },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.lonkatech.co.za/#website',
                  url: 'https://www.lonkatech.co.za',
                  name: 'Lonkatech',
                  inLanguage: 'en-ZA',
                },
                {
                  '@type': 'BreadcrumbList',
                  itemListElement:
                    item.route === '/'
                      ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: item.canonical }]
                      : [
                          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.lonkatech.co.za/' },
                          { '@type': 'ListItem', position: 2, name: item.breadcrumb, item: item.canonical },
                        ],
                },
                ...(item.route === '/services'
                  ? [
                      {
                        '@type': 'Service',
                        name: 'Business VoIP Phone Systems and Cloud PBX',
                        serviceType:
                          'Business communications, VoIP, Cloud PBX, Microsoft Teams voice and connectivity',
                        provider: { '@id': 'https://www.lonkatech.co.za/#organization' },
                        areaServed: { '@type': 'Country', name: 'South Africa' },
                        description: item.description,
                      },
                    ]
                  : []),
              ],
            };

            let html = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(item.title)}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
                `<meta name="description" content="${escapeHtml(item.description)}" />`
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
                `<link rel="canonical" href="${item.canonical}" />`
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:url" content="${item.canonical}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:title" content="${escapeHtml(item.title)}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:description" content="${escapeHtml(item.description)}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:title" content="${escapeHtml(item.title)}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:description" content="${escapeHtml(item.description)}" />`
              );

            const jsonLdTag = `    <script id="lonkatech-jsonld" type="application/ld+json">${JSON.stringify(
              jsonLd
            )}</script>\n  </head>`;
            html = html.replace('  </head>', jsonLdTag);

            if (item.dir === '') {
              fs.writeFileSync(indexPath, html, 'utf-8');
            } else {
              const targetDir = path.join(distDir, item.dir);
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
