import { createFileRoute } from "@tanstack/react-router";
import { isAdminRequest } from "@/lib/admin-auth.server";
import { publicContent } from "@/lib/public-content";
import { createSupabaseAdminClient } from "@/lib/supabase-admin.server";

const json = (body: Record<string, unknown>, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const defaults = () => publicContent.pl.instagram.posts.map((pl, index) => ({ id: `initial-${index + 1}`, pl, en: publicContent.en.instagram.posts[index] }));

export const Route = createFileRoute("/api/admin/social-posts")({
  server: { handlers: {
    GET: async ({ request }) => {
      if (!(await isAdminRequest(request))) return json({ error: "unauthorized" }, 401);
      try {
        const supabase = createSupabaseAdminClient() as any;
        const { data, error } = await supabase.from("site_settings").select("instagram_posts").eq("id", "main").maybeSingle();
        if (error) return json({ error: "posts_read_failed" }, 500);
        return json({ posts: data?.instagram_posts ?? defaults() });
      } catch (error) { console.error("Nie udało się odczytać postów", error); return json({ error: "server_error" }, 500); }
    },
    PUT: async ({ request }) => {
      if (!(await isAdminRequest(request))) return json({ error: "unauthorized" }, 401);
      try {
        const body = await request.json() as { posts?: unknown };
        if (!Array.isArray(body.posts) || body.posts.length > 500) return json({ error: "invalid_posts" }, 400);
        const ids = new Set<string>();
        for (const value of body.posts) {
          if (!value || typeof value !== "object") return json({ error: "invalid_post" }, 400);
          const post = value as Record<string, unknown>;
          if (typeof post.id !== "string" || !/^[a-zA-Z0-9_-]{1,80}$/.test(post.id) || ids.has(post.id)) return json({ error: "invalid_post_id" }, 400);
          if (!post.pl || typeof post.pl !== "object" || !post.en || typeof post.en !== "object") return json({ error: "missing_locale_content" }, 400);
          ids.add(post.id);
        }
        const supabase = createSupabaseAdminClient() as any;
        const { error } = await supabase.from("site_settings").upsert({ id: "main", instagram_posts: body.posts }, { onConflict: "id" });
        if (error) { console.error("Nie udało się zapisać postów", error); return json({ error: "posts_write_failed" }, 500); }
        return json({ ok: true });
      } catch (error) { console.error("Nie udało się zapisać postów", error); return json({ error: "server_error" }, 500); }
    },
  } },
});
