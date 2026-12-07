import { createFileRoute } from "@tanstack/react-router";
import { createSupabaseAdminClient } from "@/lib/supabase-admin.server";
import { normalizeInstagramPosts } from "@/lib/social-posts";

export const Route = createFileRoute("/api/site-settings")({
  server: { handlers: { GET: async () => {
    try {
      const supabase = createSupabaseAdminClient() as any;
      const { data } = await supabase.from("site_settings").select("booked_workshop_slots,image_urls,instagram_posts").eq("id", "main").maybeSingle();
      return Response.json({ bookedCount: data?.booked_workshop_slots ?? 2, images: data?.image_urls ?? {}, instagramPosts: data?.instagram_posts ? normalizeInstagramPosts(data.instagram_posts) : null }, { headers: { "cache-control": "no-store" } });
    } catch (error) {
      console.error("Nie udało się pobrać ustawień strony", error);
      return Response.json({ bookedCount: 2, images: {}, instagramPosts: null }, { headers: { "cache-control": "no-store" } });
    }
  } } },
});
