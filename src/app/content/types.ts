/** A page of the guide or a What's new post, as scripts/build-content.mjs writes it. */
export interface PageData {
  kind: 'doc' | 'post';
  route: string;
  title: string;
  description: string;
  date?: string;
  html: string;
  toc: { id: string; text: string; level: number }[];
  /** A Khmer page not translated yet shows the English one. */
  fallback: boolean;
  section: { title: string; route: string | null } | null;
  prev: { title: string; route: string } | null;
  next: { title: string; route: string } | null;
}

export interface NavSection {
  key: string;
  icon: string;
  title: string;
  route: string | null;
  items: { title: string; route: string }[];
}

export interface BlogItem {
  slug: string;
  route: string;
  date: string;
  title: string;
  description: string;
}
