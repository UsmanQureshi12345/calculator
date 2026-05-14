import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  slug?: string;
  ogType?: 'website' | 'article';
}

export default function SEO({ title, description, slug = '', ogType = 'website' }: SEOProps) {
  const siteName = 'CalcNova';
  const fullTitle = `${title} | ${siteName}`;
  const canonicalUrl = `https://calcnova.com/${slug}`;
  const ogImage = 'https://calcnova.com/og-image.png';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
