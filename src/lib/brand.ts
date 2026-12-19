import { helmHubUrl, ownerXUrl, siteName, siteUrl } from "../config";
import { categories } from "./categories";
import { tools } from "./tools";

/**
 * Identity copy for the homepage, the About page, and Organization / WebSite JSON-LD.
 * The site does not name a person as its maker, so the block says it is part of the Helm Hub family.
 * sameAs is only the X profile already linked from this repo (footer rel=me, twitter:site).
 * No directory listing or other social URL for PrivateAsync was found in the repo.
 */
export const brandSameAs = [ownerXUrl] as const;

export const brandAlternateName = ["privateasync.pages.dev", "PrivateAsync privacy-first software for teams"] as const;

export const siteHost = new URL(siteUrl).host;

export function siteCounts() {
  return {
    tools: tools.length,
    categories: categories.length,
  };
}

export function brandSentence(counts = siteCounts()): string {
  return `PrivateAsync is a free website that lists ${counts.tools} privacy-first tools for teams and small businesses, in ${counts.categories} categories.`;
}

export const brandFamily =
  "This site is privateasync.pages.dev, and it is part of the Helm Hub family. Helm Hub is the front door for these sites.";

export function brandDescription(counts = siteCounts()): string {
  return `${brandSentence(counts)} ${brandFamily}`;
}

export function brandJsonLd(description = brandDescription()): Record<string, unknown>[] {
  const url = `${siteUrl}/`;
  const identity = {
    name: siteName,
    alternateName: [...brandAlternateName],
    url,
    description,
    sameAs: [...brandSameAs],
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      ...identity,
      parentOrganization: { "@type": "Organization", name: "HelmHub", url: helmHubUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      ...identity,
      publisher: { "@type": "Organization", name: siteName, url },
    },
  ];
}

for (const block of brandJsonLd()) {
  if (block["@context"] !== "https://schema.org") throw new Error("Brand JSON-LD needs a schema.org context.");
  if (block["@type"] !== "Organization" && block["@type"] !== "WebSite") {
    throw new Error("Brand JSON-LD must be Organization or WebSite.");
  }
  if (!Array.isArray(block.alternateName) || block.alternateName.length === 0) {
    throw new Error("Brand JSON-LD needs alternateName.");
  }
  if (!Array.isArray(block.sameAs) || block.sameAs.some((item) => typeof item !== "string" || !item.startsWith("https://"))) {
    throw new Error("Brand JSON-LD sameAs must be https URLs already used by the site.");
  }
}
