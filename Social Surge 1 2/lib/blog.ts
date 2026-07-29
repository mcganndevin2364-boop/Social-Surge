import { HAND_POSTS } from "./blog-posts";
import { CLUSTER_POSTS } from "./cluster-data";
import type { Post } from "./blog-types";

const ALL: Post[] = [...HAND_POSTS, ...CLUSTER_POSTS];

export function getAllPosts(): Post[] {
  return [...ALL].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return ALL.find((p) => p.slug === slug);
}

export function getCategories(): { name: string; count: number }[] {
  const m = new Map<string, number>();
  for (const p of ALL) m.set(p.category, (m.get(p.category) || 0) + 1);
  return [...m.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

export function getRelated(post: Post, n = 3): Post[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, n);
}

export function getHandPosts(): Post[] {
  return [...HAND_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}
