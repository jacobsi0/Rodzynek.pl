import { createFileRoute } from "@tanstack/react-router";
import { isAdminRequest } from "@/lib/admin-auth.server";
import { createSupabaseAdminClient } from "@/lib/supabase-admin.server";

const json = (body: Record<string, unknown>, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/admin/site-settings")({
  server: { handlers: {
    GET: async ({ request }) => {
      if (!(await isAdminRequest(request))) return json({ error: "unauthorized" }, 401);
      const supabase = createSupabaseAdminClient() as any;
      const { data, error } = await supabase.from("site_settings").select("booked_workshop_slots,image_urls").eq("id", "main").maybeSingle();
      if (error) return json({ error: "settings_read_failed" }, 500);
      return json({ bookedCount: data?.booked_workshop_slots ?? 2, images: data?.image_urls ?? {} });
    },
    PATCH: async ({ request }) => {
      if (!(await isAdminRequest(request))) return json({ error: "unauthorized" }, 401);
      const body = await request.json() as { bookedCount?: number; imageKey?: string; imageUrl?: string };
      const supabase = createSupabaseAdminClient() as any;
      if (body.bookedCount !== undefined) {
        if (!Number.isInteger(body.bookedCount) || body.bookedCount < 0 || body.bookedCount > 3) return json({ error: "invalid_count" }, 400);
        const { error } = await supabase.from("site_settings").upsert({ id: "main", booked_workshop_slots: body.bookedCount }, { onConflict: "id" });
        if (error) return json({ error: "settings_write_failed" }, 500);
      } else if (body.imageKey && body.imageUrl && body.imageUrl.startsWith("https://")) {
        const { data } = await supabase.from("site_settings").select("image_urls").eq("id", "main").maybeSingle();
        const images = { ...(data?.image_urls ?? {}), [body.imageKey]: body.imageUrl };
        const { error } = await supabase.from("site_settings").upsert({ id: "main", image_urls: images }, { onConflict: "id" });
        if (error) return json({ error: "settings_write_failed" }, 500);
      } else return json({ error: "invalid_settings" }, 400);
      return json({ ok: true });
    },
    POST: async ({ request }) => {
      if (!(await isAdminRequest(request))) return json({ error: "unauthorized" }, 401);
      const form = await request.formData();
      const file = form.get("file");
      if (!(file instanceof File) || file.type !== "image/webp" || file.size > 10 * 1024 * 1024) return json({ error: "invalid_image" }, 400);
      const key = String(form.get("key") ?? "");
      if (!/^[a-z0-9-]+$/.test(key)) return json({ error: "invalid_key" }, 400);
      const supabase = createSupabaseAdminClient() as any;
      const path = `${key}-${Date.now()}.webp`;
      const { error } = await supabase.storage.from("site-images").upload(path, file, { contentType: "image/webp", cacheControl: "31536000", upsert: false });
      if (error) return json({ error: "upload_failed" }, 500);
      const { data } = supabase.storage.from("site-images").getPublicUrl(path);
      return json({ url: data.publicUrl });
    },
  } },
});
