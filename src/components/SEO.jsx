import { Helmet } from 'react-helmet-async';
import PropTypes from 'prop-types';

export default function SEO({
  title = 'VaultKeeper - Secure Password Manager & Document Vault',
  description = 'VaultKeeper is a military-grade password manager and document vault with AES-256 encryption. Secure your passwords, files, and sensitive data with zero-knowledge architecture. Free and Pro versions available.',
  keywords = 'password manager, document vault, password security, AES-256 encryption, secure password storage, password generator, two-factor authentication, biometric security, digital vault, secure documents, data encryption, password protection, cyber security, privacy tools, credential manager',
  author = 'VaultKeeper',
  url = 'https://vaultkeeper.com',
  image = 'https://vaultkeeper.com/vaultkeeper_logo.png',
  type = 'website',
  twitterCard = 'summary_large_image',
  canonicalUrl,
  structuredData,
  noindex = false,
  nofollow = false
}) {
  const fullTitle = title.includes('VaultKeeper') ? title : `${title} | VaultKeeper`;
  const currentUrl = canonicalUrl || url;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={currentUrl} />

      {/* Robots Meta */}
      {(noindex || nofollow) && (
        <meta name="robots" content={`${noindex ? 'noindex' : 'index'},${nofollow ? 'nofollow' : 'follow'}`} />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="VaultKeeper" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@VaultKeeper" />

      {/* Additional SEO Meta Tags */}
      <meta name="application-name" content="VaultKeeper" />
      <meta name="apple-mobile-web-app-title" content="VaultKeeper" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="mobile-web-app-capable" content="yes" />

      {/* Geo Tags */}
      <meta name="geo.region" content="IN" />
      <meta name="geo.placename" content="India" />

      {/* Language */}
      <meta httpEquiv="content-language" content="en-US" />

      {/* Structured Data / JSON-LD */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  author: PropTypes.string,
  url: PropTypes.string,
  image: PropTypes.string,
  type: PropTypes.string,
  twitterCard: PropTypes.string,
  canonicalUrl: PropTypes.string,
  structuredData: PropTypes.object,
  noindex: PropTypes.bool,
  nofollow: PropTypes.bool
};
