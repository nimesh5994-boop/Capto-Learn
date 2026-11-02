export interface LegalSection {
  heading: string;
  paras?: string[];
  bullets?: string[];
}

export interface LegalDoc {
  slug: string;
  title: string;
  /** One line for the index page. */
  summary: string;
  /** Who it is for, shown at the top. */
  audience: string;
  sections: LegalSection[];
}
