import { createFileRoute } from "@tanstack/react-router";
import { createSupabaseAdminClient } from "@/lib/supabase-admin.server";

function json(payload: Record<string, unknown>, status = 200) {
  return Response.json(payload, {
    status,
    headers: {
      "cache-control": "no-store",
      "content-type": "application/json",
    },
  });
}

export const Route = createFileRoute("/api/availability")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const supabase = createSupabaseAdminClient() as any;
          const { data } = await supabase.from("site_settings").select("booked_workshop_slots").eq("id", "main").maybeSingle();
          return json({ bookedCount: data?.booked_workshop_slots ?? 2 });
        } catch (error) {
          console.error("Błąd serwera podczas sprawdzania dostępności:", error);
          return json({ bookedCount: 2 });
        }
      },
    },
  },
});
