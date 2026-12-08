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
  if (!hasLegacyIds) {
    const defaultById = new Map(defaults.map((post) => [post.id, post]));
    return stored.filter((post) => post && typeof post === "object").map((post, index) => {
      const value = post as Record<string, unknown>;
      const fallback = defaultById.get(String(value.id)) ?? defaults[index];
      const normalizeLocale = (locale: unknown, base: unknown) => {
        const source = locale && typeof locale === "object" ? locale as Record<string, any> : {};
        const original = base && typeof base === "object" ? base as Record<string, any> : {};
        const merged = { ...original, ...source };
        const media = merged.media && typeof merged.media === "object" ? merged.media : original.media;
        const normalizedMedia = media?.type === "carousel"
          ? { ...media, type: "carousel", images: Array.isArray(media.images) ? media.images.filter((url: unknown): url is string => typeof url === "string" && Boolean(url.trim())) : [] }
          : media?.type === "video"
            ? { ...media, type: "video", video: typeof media.video === "string" ? media.video : "" }
            : { ...media, type: "image", image: typeof media?.image === "string" ? media.image : "" };
        const caption = merged.caption && typeof merged.caption === "object" ? merged.caption : original.caption;
        return {
          ...merged,
          media: normalizedMedia,
          ...(caption ? { caption: { ...caption, paragraphs: Array.isArray(caption.paragraphs) ? caption.paragraphs.filter((line: unknown): line is string => typeof line === "string") : [] } } : {}),
        };
      };
      const base = fallback as { pl: unknown; en: unknown } | undefined;
      return {
        ...value,
        id: typeof value.id === "string" ? value.id : `post-${index + 1}`,
        pl: normalizeLocale(value.pl, base?.pl),
        en: normalizeLocale(value.en, base?.en),
      };
    });
  }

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
