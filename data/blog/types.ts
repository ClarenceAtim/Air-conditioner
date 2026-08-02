/**
 * Blog content model. Posts are authored as plain data so pages can be fully
 * statically generated and enriched with Schema.org markup (BlogPosting,
 * BreadcrumbList and FAQPage) at render time.
 */

/** A third-level (H3) block within a section. */
export interface BlogSubsection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

/** A second-level (H2) content section. */
export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: BlogSubsection[];
}

/** A single FAQ entry — rendered visually and as FAQPage structured data. */
export interface BlogFaq {
  question: string;
  answer: string;
}

/** An internal link to a related product, category or page. */
export interface BlogLink {
  label: string;
  href: string;
}

export interface BlogPost {
  /** URL slug — also the dynamic route param at /blog/[slug]. */
  slug: string;
  /** SEO <title>. */
  title: string;
  /** Meta description. */
  description: string;
  /** Short summary shown on cards. */
  excerpt: string;
  /** ISO publish date. */
  date: string;
  /** ISO last-updated date. */
  updated?: string;
  readingTime: string;
  author: string;
  /** Cover image path under /public. */
  cover: string;
  coverAlt: string;
  tags: string[];
  keywords: string[];
  /** Lead paragraphs shown before the first H2. */
  intro: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  /** Internal links to related products / categories. */
  relatedLinks?: BlogLink[];
}
