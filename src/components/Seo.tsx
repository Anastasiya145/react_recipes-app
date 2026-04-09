import { useEffect } from "react";

interface SeoProps {
  description: string;
  keywords?: string;
  title: string;
}

const defaultSiteName = "Harvest Table";

function setMetaByName(name: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[name="${name}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("name", name);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setMetaByProperty(property: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("property", property);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", url);
}

function Seo({ description, keywords, title }: SeoProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${defaultSiteName}`;
    const canonicalUrl = window.location.href;

    document.title = fullTitle;

    setMetaByName("description", description);

    if (keywords) {
      setMetaByName("keywords", keywords);
    }

    setMetaByProperty("og:title", fullTitle);
    setMetaByProperty("og:description", description);
    setMetaByProperty("og:url", canonicalUrl);
    setMetaByProperty("og:site_name", defaultSiteName);
    setMetaByName("twitter:title", fullTitle);
    setMetaByName("twitter:description", description);
    setCanonical(canonicalUrl);
  }, [description, keywords, title]);

  return null;
}

export default Seo;
