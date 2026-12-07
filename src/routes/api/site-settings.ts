import { createFileRoute } from "@tanstack/react-router";
import { createSupabaseAdminClient } from "@/lib/supabase-admin.server";

export const Route = createFileRoute("/api/site-settings")({
  server: { handlers: { GET: async () => {
    try {
      const supabase = createSupabaseAdminClient() as any;
      const { data } = await supabase.from("site_settings").select("booked_workshop_slots,image_urls").eq("id", "main").maybeSingle();
      return Response.json({ bookedCount: data?.booked_workshop_slots ?? 2, images: data?.image_urls ?? {} }, { headers: { "cache-control": "no-store" } });
    } catch (error) {
      console.error("Nie udało się pobrać ustawień strony", error);
      return Response.json({ bookedCount: 2, images: {} }, { headers: { "cache-control": "no-store" } });
    }
  } } },
});
