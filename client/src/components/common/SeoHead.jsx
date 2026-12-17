import { Helmet } from 'react-helmet-async';
import { useSettings } from '../../context/SettingsContext';

export default function SeoHead({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  schemaData = null,
}) {
  const { settings } = useSettings();
  const siteUrl = (
    import.meta.env.VITE_SITE_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://surajmanjhi.art')
  ).replace(/\/+$/, '');

  const fullTitle = title
    ? `${title} | ${settings.artistName}`
    : settings.seo?.siteTitle || `${settings.artistName} — Artist Portfolio`;
  const metaDesc = description || settings.seo?.metaDescription;
  const canonicalUrl = `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
  const ogImg = image || settings.seo?.ogImage || settings.heroImage?.url;
  const absoluteOgImg = ogImg?.startsWith('http')
    ? ogImg
    : ogImg
    ? `${siteUrl}${ogImg}`
    : '';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings.artistName,
    jobTitle: 'Artist, Sculptor, Painter & Interior Wall Artist',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Arjangarh, New Delhi',
      addressRegion: 'Delhi',
      addressCountry: 'IN',
    },
    url: siteUrl,
  };

  const schemas = schemaData ? [personSchema, schemaData] : [personSchema];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      {absoluteOgImg && <meta property="og:image" content={absoluteOgImg} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      {absoluteOgImg && <meta name="twitter:image" content={absoluteOgImg} />}

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
