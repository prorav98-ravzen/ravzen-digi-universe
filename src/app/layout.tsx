import type { Metadata, Viewport } from 'next'
import { Inter, Orbitron, JetBrains_Mono, Plus_Jakarta_Sans, Sora } from 'next/font/google'
import '@/styles/globals.css'
import { SITE_CONFIG } from '@/config/site'

// ── Fonts ─────────────────────────────────────────────────────────────────────

const inter = Inter({
  subsets:  ['latin'],
  variable: '--font-inter',
  display:  'swap',
  preload:  true,
})

const orbitron = Orbitron({
  subsets:  ['latin'],
  variable: '--font-orbitron',
  display:  'swap',
  weight:   ['400', '500', '600', '700', '800', '900'],
  preload:  true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets:  ['latin'],
  variable: '--font-jetbrains-mono',
  display:  'swap',
  weight:   ['400', '500'],
  preload:  false, // Not above the fold — defer
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['600'],
})

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['500', '600', '700'],
  preload: true,
})

// ── SEO metadata ──────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default:  'RAVZEN Graphic | Graphic Design & Branding Sri Lanka',
    template: '%s | RAVZEN',
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  verification: {
    google: 'VO23LmvT5amaby8GHNPkaoN15YEZC8qphmNFEn3GSg0',
  },
  keywords: [
    'RAVZEN Graphic', 'RAVZEN Graphics', 'RAVZEN', 'RAVZEN DiGi Universe', 'creative studio', 'graphic design', 'logo design',
    'brand identity', 'packaging design', 'UI/UX design', 'branding',
    'Sri Lanka', 'product advertising', 'social media design',
  ],
  authors: [{ name: 'RAVZEN', url: SITE_CONFIG.url }],
  creator: 'RAVZEN',
  publisher: 'RAVZEN',
  category: 'design',
  openGraph: {
    type:        'website',
    locale:      'en_US',
    url:          SITE_CONFIG.url,
    siteName:     SITE_CONFIG.name,
    title:       `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description:  SITE_CONFIG.description,
    images: [
      {
        url:    SITE_CONFIG.ogImage,
        width:  1024,
        height: 801,
        alt:    `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
        type:   'image/png',
      },
    ],
  },
  twitter: {
    card:        'summary_large_image',
    title:       `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description:  SITE_CONFIG.description,
    images:      [{ url: SITE_CONFIG.ogImage, alt: SITE_CONFIG.name }],
    creator:      SITE_CONFIG.twitterHandle,
    site:         SITE_CONFIG.twitterHandle,
  },
  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:                true,
      follow:               true,
      'max-image-preview':  'large',
      'max-snippet':        -1,
      'max-video-preview':  -1,
    },
  },
  // Canonical URLs belong to individual routes; a root canonical incorrectly
  // tells search engines that every service and article is the homepage.
  icons: {
    icon: '/images/ravzen-logo.png',
    shortcut: '/images/ravzen-logo.png',
    apple: '/images/ravzen-logo.png',
  },
  // Prevent browser translation prompts — this is a branded experience
  other: {
    'google':        'notranslate',
    'apple-mobile-web-app-capable':           'yes',
    'apple-mobile-web-app-status-bar-style':  'black-translucent',
    'apple-mobile-web-app-title':             'RAVZEN',
    'mobile-web-app-capable':                 'yes',
    'format-detection':                       'telephone=no',
  },
}

export const viewport: Viewport = {
  themeColor:             SITE_CONFIG.themeColor,
  colorScheme:            'dark',
  width:                  'device-width',
  initialScale:           1,
  maximumScale:           5,
  userScalable:           true,   // accessibility
}

// ── Structured data ───────────────────────────────────────────────────────────

const structuredData = {
  '@context': 'https://schema.org',
  '@type':    'Organization',
  '@id':      `${SITE_CONFIG.url}/#organization`,
  name:        'RAVZEN Graphic',
  alternateName: ['RAVZEN', 'RAVZEN DiGi Universe', 'RAVZEN Graphic Design'],
  telephone: '+94781556575',
  founder: { '@type': 'Person', '@id': `${SITE_CONFIG.url}/about-ravzen#designer`, name: 'Ravindu Zekara Hemantha', url: `${SITE_CONFIG.url}/about-ravzen` },
  url:         SITE_CONFIG.url,
  description: SITE_CONFIG.description,
  logo: new URL('/images/ravzen-logo.png', SITE_CONFIG.url).toString(),
  address: { '@type': 'PostalAddress', addressLocality: 'Bibile', addressRegion: 'Uva Province', addressCountry: 'LK' },
  sameAs:     ['https://www.instagram.com/ravzen_graphic/'],
}

// ── Root layout ───────────────────────────────────────────────────────────────

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable} ${jakarta.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </head>
      <body
        className="bg-[var(--color-void)] text-[var(--color-energy-white)] antialiased"
      >
        {/* Global skip link for keyboard accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div id="main-content">
          {children}
        </div>
        {/* Subtle touch / click ripple — bubble particles remain disabled */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
              document.addEventListener('pointerdown', (event) => {
                if (event.button !== undefined && event.button !== 0) return;
                const ripple = document.createElement('span');
                const size = 58;
                ripple.setAttribute('aria-hidden', 'true');
                Object.assign(ripple.style, {
                  position: 'fixed',
                  left: (event.clientX - size / 2) + 'px',
                  top: (event.clientY - size / 2) + 'px',
                  width: size + 'px',
                  height: size + 'px',
                  border: '1.5px solid rgba(255, 165, 55, 0.72)',
                  borderRadius: '50%',
                  boxShadow: '0 0 16px rgba(255, 145, 35, 0.16), inset 0 0 10px rgba(255, 165, 55, 0.08)',
                  pointerEvents: 'none',
                  zIndex: '99999',
                  transform: 'scale(0.28)',
                  opacity: '0.9',
                });
                document.body.appendChild(ripple);
                const animation = ripple.animate(
                  [
                    { transform: 'scale(0.28)', opacity: 0.9 },
                    { transform: 'scale(1.35)', opacity: 0 },
                  ],
                  { duration: 560, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
                );
                animation.onfinish = () => ripple.remove();
              }, { passive: true });
            })();`,
          }}
        />
        {/* Lightweight multicolour cursor smoke trail — desktop fine pointers only. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
              const canvas = document.createElement('canvas');
              canvas.setAttribute('aria-hidden', 'true');
              Object.assign(canvas.style, {
                position: 'fixed', inset: '0', width: '100%', height: '100%',
                pointerEvents: 'none', zIndex: '9998', opacity: '0.82'
              });
              document.body.appendChild(canvas);
              const ctx = canvas.getContext('2d', { alpha: true });
              if (!ctx) { canvas.remove(); return; }
              let width = 0, height = 0, dpr = 1, frame = 0;
              const motes = [];
              const colours = [
                [255, 91, 35], [255, 166, 45], [255, 213, 91],
                [235, 65, 48], [255, 125, 62], [157, 78, 221],
                [190, 110, 255]
              ];
              const resize = () => {
                dpr = Math.min(window.devicePixelRatio || 1, 1.5);
                width = window.innerWidth; height = window.innerHeight;
                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              };
              resize();
              window.addEventListener('resize', resize, { passive: true });
              let last = 0;
              document.addEventListener('pointermove', (event) => {
                if (event.pointerType === 'touch') return;
                const now = performance.now();
                if (now - last < 18) return;
                last = now;
                const count = 2;
                for (let i = 0; i < count && motes.length < 34; i++) {
                  const c = colours[(Math.random() * colours.length) | 0];
                  motes.push({
                    x: event.clientX + (Math.random() - .5) * 10,
                    y: event.clientY + (Math.random() - .5) * 10,
                    vx: (Math.random() - .5) * .65,
                    vy: -.25 - Math.random() * .8,
                    radius: 15 + Math.random() * 23,
                    life: 1, decay: .012 + Math.random() * .009,
                    colour: c
                  });
                }
              }, { passive: true });
              const draw = () => {
                ctx.clearRect(0, 0, width, height);
                ctx.globalCompositeOperation = 'lighter';
                for (let i = motes.length - 1; i >= 0; i--) {
                  const p = motes[i];
                  p.x += p.vx; p.y += p.vy;
                  p.vx *= .985; p.vy *= .99;
                  p.radius += .22; p.life -= p.decay;
                  if (p.life <= 0) { motes.splice(i, 1); continue; }
                  const [red, green, blue] = p.colour;
                  const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
                  gradient.addColorStop(0, 'rgba(' + red + ',' + green + ',' + blue + ',' + (.12 * p.life) + ')');
                  gradient.addColorStop(.42, 'rgba(' + red + ',' + green + ',' + blue + ',' + (.055 * p.life) + ')');
                  gradient.addColorStop(1, 'rgba(' + red + ',' + green + ',' + blue + ',0)');
                  ctx.fillStyle = gradient;
                  ctx.beginPath();
                  ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                  ctx.fill();
                }
                ctx.globalCompositeOperation = 'source-over';
                frame = requestAnimationFrame(draw);
              };
              frame = requestAnimationFrame(draw);
              document.addEventListener('visibilitychange', () => {
                if (document.hidden) cancelAnimationFrame(frame);
                else if (!frame) frame = requestAnimationFrame(draw);
              });
            })();`,
          }}
        />
      </body>
    </html>
  )
}
