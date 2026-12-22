interface Post {
  data: { title: string; pubDate: Date; draft: boolean };
}

/** Newest first; notes from the same day are sorted by title. Drafts are left out by default. */
export function selectPosts<T extends Post>(
  posts: readonly T[],
  { includeDrafts = false } = {},
): T[] {
  return posts
    .filter((post) => includeDrafts || !post.data.draft)
    .sort(
      (a, b) =>
        b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
        a.data.title.localeCompare(b.data.title, 'es'),
    );
}
