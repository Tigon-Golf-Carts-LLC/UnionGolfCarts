import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  townName?: string;
  ogImage?: string;
  ogType?: string;
  ogImageWidth?: string;
  ogImageHeight?: string;
  heroBackgroundImage?: string;
}

export default function SEOHead({ 
  title, 
  description, 
  keywords = "golf carts Union County NJ, electric golf carts New Jersey, DENAGO golf carts, EVOLUTION golf carts, golf cart sales Union County, golf cart service Union County, golf cart rentals NJ", 
  canonicalUrl,
  townName,
  ogImage,
  ogType = "website",
  ogImageWidth = "1200",
  ogImageHeight = "630",
  heroBackgroundImage
}: SEOHeadProps) {
  
  // Choose OG image: hero background > provided ogImage > fallback to logo
  const finalOgImage = heroBackgroundImage || ogImage || "/attached_assets/Union Golf Carts - Golf Carts In Union County New Jersey_1756238390938.jpeg";
  
  useEffect(() => {
    // Set page title
    document.title = title;

    // Helper function to update or create meta tag
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      const existingTag = document.querySelector(`meta[${attribute}="${name}"]`);
      if (existingTag) {
        existingTag.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        meta.setAttribute(attribute, name);
        meta.content = content;
        document.head.appendChild(meta);
      }
    };

    // Helper function to update or create link tag
    const updateLinkTag = (rel: string, href: string, attributes: Record<string, string> = {}) => {
      const existingLink = document.querySelector(`link[rel="${rel}"]`);
      if (existingLink) {
        existingLink.setAttribute("href", href);
        Object.entries(attributes).forEach(([key, value]) => {
          existingLink.setAttribute(key, value);
        });
      } else {
        const link = document.createElement("link");
        link.rel = rel;
        link.href = href;
        Object.entries(attributes).forEach(([key, value]) => {
          link.setAttribute(key, value);
        });
        document.head.appendChild(link);
      }
    };

    // Basic Meta Tags
    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);
    updateMetaTag("author", "Union Golf Carts");
    updateMetaTag("robots", "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1");
    updateMetaTag("googlebot", "index, follow");
    updateMetaTag("bingbot", "index, follow");
    updateMetaTag("rating", "general");
    updateMetaTag("distribution", "global");
    updateMetaTag("revisit-after", "7 days");
    updateMetaTag("language", "English");
    
    // Geo Meta Tags
    updateMetaTag("geo.region", "US-NJ");
    updateMetaTag("geo.placename", townName || "Union County, New Jersey");
    updateMetaTag("geo.position", "40.6639;-74.3073");
    updateMetaTag("ICBM", "40.6639, -74.3073");

    // Canonical & Alternate Links
    if (canonicalUrl) {
      updateLinkTag("canonical", canonicalUrl);
      updateLinkTag("alternate", canonicalUrl, { hreflang: "en-us" });
      updateLinkTag("alternate", canonicalUrl, { hreflang: "x-default" });
    }

    // Open Graph Meta Tags
    updateMetaTag("og:locale", "en_US", true);
    updateMetaTag("og:type", ogType, true);
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:site_name", "Union Golf Carts", true);
    updateMetaTag("og:image", `https://uniongolfcarts.com${finalOgImage}`, true);
    updateMetaTag("og:image:width", ogImageWidth, true);
    updateMetaTag("og:image:height", ogImageHeight, true);
    updateMetaTag("og:image:type", finalOgImage.endsWith('.png') ? 'image/png' : 'image/jpeg', true);
    updateMetaTag("og:image:alt", `${title} - Union Golf Carts`, true);
    updateMetaTag("og:image:secure_url", `https://uniongolfcarts.com${finalOgImage}`, true);
    updateMetaTag("article:publisher", "https://www.facebook.com/uniongolfcarts/", true);
    updateMetaTag("article:modified_time", new Date().toISOString(), true);
    updateMetaTag("article:published_time", "2025-01-23T00:00:00-05:00", true);
    if (canonicalUrl) {
      updateMetaTag("og:url", canonicalUrl, true);
    }

    // Twitter Card Meta Tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:site", "@Union CountyGolfCarts");
    updateMetaTag("twitter:creator", "@Union CountyGolfCarts");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", `https://uniongolfcarts.com${finalOgImage}`);
    updateMetaTag("twitter:image:alt", `${title} - Union Golf Carts`);
    updateMetaTag("twitter:domain", "uniongolfcarts.com");

    // Mobile & App Meta Tags
    updateMetaTag("mobile-web-app-capable", "yes");
    updateMetaTag("apple-mobile-web-app-capable", "yes");
    updateMetaTag("apple-mobile-web-app-status-bar-style", "black-translucent");
    updateMetaTag("apple-mobile-web-app-title", "Union Golf Carts");
    updateMetaTag("application-name", "Union Golf Carts");
    updateMetaTag("theme-color", "#0e2e55");
    updateMetaTag("msapplication-TileColor", "#0e2e55");
    updateMetaTag("msapplication-TileImage", "/attached_assets/BAYVILLE GOLF CARTS (1)_1756300912850.png");

    // Search Engine Verification
    updateMetaTag("google-site-verification", "G-DTDH7LVGPN");

    // Business Meta Tags
    updateMetaTag("contact", "info@uniongolfcarts.com");
    updateMetaTag("copyright", "© 2025 Union Golf Carts");
    updateMetaTag("reply-to", "info@uniongolfcarts.com");
    updateMetaTag("owner", "Union Golf Carts");
    updateMetaTag("telephone", "+19085550123");
    updateMetaTag("address", townName ? `${townName}, NJ, United States` : "Union County, NJ 08721, United States");

    // Additional SEO Meta Tags
    updateMetaTag("referrer", "no-referrer-when-downgrade");
    updateMetaTag("format-detection", "telephone=yes");
    updateMetaTag("HandheldFriendly", "true");

    // Pinterest Specific
    updateMetaTag("pinterest-rich-pin", "true");
    updateMetaTag("og:see_also", "https://www.pinterest.com/uniongolfcarts/", true);

    // Set favicon and icons
    updateLinkTag("icon", "/attached_assets/BAYVILLE GOLF CARTS (1)_1756300912850.png", { type: "image/png", sizes: "32x32" });
    updateLinkTag("apple-touch-icon", "/attached_assets/BAYVILLE GOLF CARTS (1)_1756300912850.png", { sizes: "180x180" });
    updateLinkTag("mask-icon", "/attached_assets/BAYVILLE GOLF CARTS (1)_1756300912850.png", { color: "#0e2e55" });

    // Social Media Profile Links
    updateLinkTag("me", "https://www.facebook.com/uniongolfcarts/");
    
    // Preconnect for Performance
    const preconnectExists = document.querySelector('link[rel="preconnect"][href="https://fonts.googleapis.com"]');
    if (!preconnectExists) {
      updateLinkTag("preconnect", "https://fonts.googleapis.com");
      updateLinkTag("preconnect", "https://fonts.gstatic.com", { crossorigin: "" });
      updateLinkTag("dns-prefetch", "https://www.google-analytics.com");
      updateLinkTag("dns-prefetch", "https://www.googletagmanager.com");
    }

    // Structured Data (JSON-LD) - Enhanced for town-specific pages
    const structuredData = townName ? {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": `Union Golf Carts - ${townName}`,
      "description": description,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": townName,
        "addressRegion": "NJ",
        "addressCountry": "US"
      },
      "telephone": "+1-908-555-0123",
      "email": "info@uniongolfcarts.com",
      "url": canonicalUrl,
      "logo": "https://uniongolfcarts.com/attached_assets/BAYVILLE GOLF CARTS (1)_1756300912850.png",
      "image": `https://uniongolfcarts.com${finalOgImage}`,
      "serviceArea": {
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": "40.6639",
          "longitude": "-74.3073"
        },
        "geoRadius": "50000"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Golf Cart Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Product",
              "name": "Electric Golf Carts",
              "brand": ["DENAGO", "EVOLUTION"]
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Golf Cart Sales"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Golf Cart Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Golf Cart Rentals"
            }
          }
        ]
      },
      "openingHours": "Mo-Sa 09:00-18:00",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "127"
      },
      "priceRange": "$$",
      "sameAs": [
        "https://www.facebook.com/uniongolfcarts/",
        "https://twitter.com/Union CountyGolfCarts",
        "https://www.pinterest.com/uniongolfcarts/"
      ]
    } : {
      "@context": "https://schema.org",
      "@type": "AutomotiveBusiness",
      "name": "Union Golf Carts",
      "image": `https://uniongolfcarts.com${finalOgImage}`,
      "url": canonicalUrl || "https://uniongolfcarts.com",
      "telephone": "+1-908-555-0123",
      "email": "info@uniongolfcarts.com",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Union County",
        "addressLocality": "Union County",
        "addressRegion": "NJ",
        "postalCode": "08721",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 40.6639,
        "longitude": -74.3073
      },
      "openingHoursSpecification": [{
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "18:00"
      }],
      "sameAs": [
        "https://www.facebook.com/uniongolfcarts/",
        "https://twitter.com/Union CountyGolfCarts",
        "https://www.pinterest.com/uniongolfcarts/"
      ]
    };

    const existingScript = document.querySelector('script[type="application/ld+json"][data-seohead]');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(structuredData);
    } else {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seohead", "true");
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [title, description, keywords, canonicalUrl, townName, ogImage, ogType, ogImageWidth, ogImageHeight, finalOgImage]);

  return null;
}
