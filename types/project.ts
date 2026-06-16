export interface Project {
  slug: string;

  title: string;
  category: string;

  year: string;

  summary: string;

  status?: string;

  type?: string;
  role?: string;

  problem?: string;
  solution?: string;
  impact?: string;

  learned?: string[];

  tech?: string[];

  images?: string[];

  github?: string;
  demo?: string;

  featured?: boolean;
}