import { useEffect } from "react";

const DEFAULT_OG_IMAGE = "https://feelgoodindustries.in/site-logo.svg";

export interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  /** Full URL for Open Graph / Twitter image; defaults to site logo */
  ogImage?: string;
  noIndex?: boolean;
}

const SEOHead = ({ title, description, keywords, canonical, ogImage, noIndex }: SEOHeadProps) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    if (noIndex) {
      setMeta("robots", "noindex, nofollow");
      document.querySelector('link[rel="canonical"]')?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
    } else {
      setMeta("robots", "index, follow");
      if (canonical) {
        let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
        if (!link) {
          link = document.createElement("link");
          link.setAttribute("rel", "canonical");
          document.head.appendChild(link);
        }
        link.setAttribute("href", canonical);
      }
    }

    setMeta("description", description);
    if (keywords) setMeta("keywords", keywords);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    const resolvedOg = ogImage ?? DEFAULT_OG_IMAGE;
    setMeta("og:image", resolvedOg, "property");
    setMeta("twitter:image", resolvedOg);

    if (canonical && !noIndex) {
      setMeta("og:url", canonical, "property");
    }
  }, [title, description, keywords, canonical, ogImage, noIndex]);

  return null;
};

export default SEOHead;
