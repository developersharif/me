export interface ImageRef {
  slug: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  desc: string;
  /** Flat colour behind the screenshot, reused as the name highlight in the hero. */
  color: string;
  /** Full-width row. Keep the projects between wide ones in pairs. */
  wide?: boolean;
  link?: string;
  repo?: string;
  tech: string[];
  /** A project shows either a screenshot or terminal output. */
  image?: ImageRef;
  terminal?: string[];
}

export interface MoreProject {
  title: string;
  desc: string;
  link?: string;
  repo?: string;
}

export interface Post {
  title: string;
  date: string;
  link: string;
}

/** Hero text: plain strings, or a reference to a project by id. */
export type StatementPart = string | { project: string; label?: string };

export interface PortfolioData {
  name: string;
  nav: { id: string; label: string }[];
  hero: { statement: StatementPart[]; note: string; company: { name: string; link: string }; photo: { w: number; h: number; alt: string } };
  work: { heading: string; projects: Project[]; moreTitle: string; more: MoreProject[] };
  about: {
    heading: string;
    story: string[];
    photo: ImageRef;
    jobsTitle: string;
    jobs: { title: string; org: string; period: string; link?: string }[];
    skillsTitle: string;
    skills: { label: string; items: string[] }[];
  };
  writing: { heading: string; medium: string; posts: Post[] };
  contact: {
    heading: string;
    line: string;
    email: string;
    links: { label: string; href: string }[];
    cv: string;
  };
}
