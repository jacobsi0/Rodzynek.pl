import { publicContent } from "@/lib/public-content";

const legacyIds: Record<string, string> = {
  "initial-1": "DY2OfVODHHS",
  "initial-2": "Dd9F5jDsgYP",
  "initial-3": "Dd6LOe1DHXA",
  "initial-4": "DYma-XSCUUo",
};

export function getDefaultInstagramPosts() {
  return publicContent.pl.instagram.posts.map((pl, index) => {
    const en = publicContent.en.instagram.posts[index];
    const shortcode = pl.url?.split("/").filter(Boolean).at(-1) ?? `post-${index + 1}`;
    return { id: shortcode, pl, en };
  });
}

export function normalizeInstagramPosts(stored: unknown) {
  const defaults = getDefaultInstagramPosts();
  if (!Array.isArray(stored)) return defaults;

  const hasLegacyIds = stored.length === 4 && stored.every((post) =>
    post && typeof post === "object" && typeof (post as { id?: unknown }).id === "string" && legacyIds[(post as { id: string }).id],
  );
  if (!hasLegacyIds) return stored;

  const oldPosts = new Map(stored.map((post) => {
    const value = post as { id: string };
    return [legacyIds[value.id], value];
  }));

  return defaults.map((post) => {
    const saved = oldPosts.get(post.id) as { pl?: Record<string, unknown>; en?: Record<string, unknown> } | undefined;
    if (!saved) return post;
    const mergeLocale = (base: Record<string, unknown>, edited?: Record<string, unknown>) => ({
      ...base,
      ...edited,
      likes: base.likes,
      comments: base.comments,
      shares: base.shares,
      reposts: base.reposts,
    });
    return { ...post, pl: mergeLocale(post.pl as Record<string, unknown>, saved.pl), en: mergeLocale(post.en as Record<string, unknown>, saved.en) };
  });
}
