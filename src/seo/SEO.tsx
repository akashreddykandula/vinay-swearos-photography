import { useEffect } from "react";
import { BUSINESS } from "@/data/site";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  structuredData?: Record<string, unknown>;
}

function setMeta(name: string, content: string, isProperty = false) {
  const attr = isProperty ? "property" : "name";
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setStructuredData(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/**
 * Sets document title, meta description, Open Graph, Twitter card,
 * canonical URL, and optional JSON-LD structured data for the current page.
 */
export default function SEO({ title, description, path = "/", image, structuredData }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(BUSINESS.name) ? title : `${title} | ${BUSINESS.name}`;
    document.title = fullTitle;

    const url = `${BUSINESS.siteUrl}${path}`;
    const ogImage = image || `${BUSINESS.siteUrl}/og-image.jpg`;

    setMeta("description", description);
    setCanonical(url);

    setMeta("og:type", "website", true);
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:url", url, true);
    setMeta("og:image", ogImage, true);
    setMeta("og:site_name", BUSINESS.name, true);

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", ogImage);

    if (structuredData) {
      setStructuredData("page-structured-data", structuredData);
    }
  }, [title, description, path, image, structuredData]);

  return null;
}
