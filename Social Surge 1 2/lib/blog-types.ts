export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  category: string;
  author: string;
  tlDr: string;
  bodyHtml: string;
  tags: string[];
  source: "hand" | "cluster";
}
