import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Pencil,
  Plus,
  X,
  Check,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/site/shell";
import { siteImages } from "@/lib/site-images";

type Submission = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  organization: string;
  topic: string;
  timeframe: string | null;
  message: string | null;
  status: string;
  notes: string | null;
};

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Panel administracyjny | Rodzynek.pl" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pl-PL", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function emptySocialPost(locale: "pl" | "en") {
  return {
    url: "", date: "", tag: "", title: "", excerpt: "", likes: "0", comments: "0", shares: "0",
    type: locale === "pl" ? "Post" : "Post", reposts: "0",
    media: { type: "image", image: "" },
  };
}

function SocialField({ label, value, onChange, multiline = false }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean }) {
  return <label className="block text-xs font-semibold text-ink-soft">{label}
    {multiline ? <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={3} className="mt-1 w-full resize-y rounded-lg border border-border bg-warm px-3 py-2 text-sm font-normal text-ink" /> : <Input value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 h-10 bg-warm font-normal text-ink" />}
  </label>;
}

function StatusSelector({
  status,
  onChange,
  disabled,
}: {
  status: string;
  onChange: (newStatus: string) => void;
  disabled?: boolean;
}) {
  const statuses = [
    {
      value: "new",
      label: "Nowe",
      styles: "bg-clay-soft text-clay border-clay/15 dark:border-clay/30",
    },
    {
      value: "contacted",
      label: "W kontakcie",
      styles: "bg-honey/15 text-clay dark:text-honey border-honey/25",
    },
    {
      value: "scheduled",
      label: "Umówione",
      styles: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    },
    {
      value: "completed",
      label: "Zrealizowane",
      styles: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    },
    {
      value: "archived",
      label: "Zarchiwizowane",
      styles: "bg-sand/40 text-ink-soft dark:bg-sand/20 border-border",
    },
  ];

  const current = statuses.find((s) => s.value === status) || statuses[0];

  return (
    <div className="relative inline-block" onClick={(e) => e.stopPropagation()}>
      <select
        value={status}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`appearance-none rounded-full px-3 py-1 text-xs font-semibold border outline-none pr-7 cursor-pointer transition focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-60 ${current.styles}`}
      >
        {statuses.map((s) => (
          <option key={s.value} value={s.value} className="bg-card text-foreground">
            {s.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] opacity-65">
        ▼
      </span>
    </div>
  );
}

function EditableNotes({
  id,
  initialNotes,
  onSave,
}: {
  id: string;
  initialNotes: string | null;
  onSave: (id: string, notes: string | null) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(initialNotes ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValue(initialNotes ?? "");
  }, [initialNotes]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(id, value.trim() ? value : null);
      setEditing(false);
    } catch {
      // Błąd obsłużony w rodzicu
    } finally {
      setSaving(false);
    }
  };

  if (editing) {
    return (
      <div className="flex flex-col gap-1.5 min-w-[200px]" onClick={(e) => e.stopPropagation()}>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={saving}
          className="w-full min-h-[60px] text-xs rounded-lg border border-border bg-warm p-2 outline-none focus:border-clay focus:bg-card focus-visible:ring-1 focus-visible:ring-clay/30 text-foreground"
          placeholder="Dodaj notatkę..."
          autoFocus
        />
        <div className="flex gap-1 justify-end">
          <Button
            size="sm"
            variant="outline"
            className="h-7 px-2 text-[10px] bg-card hover:bg-clay-soft"
            disabled={saving}
            onClick={() => {
              setValue(initialNotes ?? "");
              setEditing(false);
            }}
          >
            <X className="mr-1 h-3 w-3" /> Anuluj
          </Button>
          <Button
            size="sm"
            className="h-7 px-2 text-[10px] bg-clay hover:opacity-90 text-primary-foreground"
            disabled={saving}
            onClick={handleSave}
          >
            <Check className="mr-1 h-3 w-3" /> Zapisz
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => setEditing(true)}
      className="group relative cursor-pointer min-h-[36px] rounded-xl p-2 transition hover:bg-clay-soft/40 hover:ring-1 hover:ring-clay/10"
    >
      {initialNotes ? (
        <p className="text-xs text-muted-foreground whitespace-pre-wrap pr-5">{initialNotes}</p>
      ) : (
        <span className="text-xs text-muted-foreground/45 italic flex items-center gap-1">
          <Plus className="h-3 w-3" /> Dodaj notatkę
        </span>
      )}
      {initialNotes && (
        <span className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity text-clay">
          <Pencil className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  );
}

function exportToCSV(data: Submission[]) {
  const headers = [
    "Data",
    "Imię i nazwisko",
    "E-mail",
    "Organizacja",
    "Temat",
    "Preferowany termin",
    "Wiadomość",
    "Status",
    "Notatki",
  ];
  const rows = data.map((s) => [
    formatDate(s.created_at),
    s.name,
    s.email,
    s.organization,
    s.topic,
    s.timeframe ?? "",
    s.message ?? "",
    s.status,
    s.notes ?? "",
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows]
      .map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(","))
      .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `zgloszenia_rodzynek_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [query, setQuery] = useState("");
  const [bookedCount, setBookedCount] = useState(2);
  const [savingSlots, setSavingSlots] = useState(false);
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [uploadingImage, setUploadingImage] = useState<string | null>(null);
  const [socialPosts, setSocialPosts] = useState<any[]>([]);
  const [socialLocale, setSocialLocale] = useState<"pl" | "en">("pl");
  const [savingSocialPosts, setSavingSocialPosts] = useState(false);

  useEffect(() => {
    if (!authenticated) return;
    fetch("/api/admin/site-settings", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Nie udało się pobrać ustawień strony");
        return response.json();
      })
      .then((data: { bookedCount?: number; images?: Record<string, string> }) => {
        setBookedCount(data.bookedCount ?? 2);
        setImageUrls(data.images ?? {});
      })
      .catch((error) => { console.error(error); toast.error("Nie udało się pobrać ustawień strony"); });
  }, [authenticated]);

  useEffect(() => {
    if (!authenticated) return;
    fetch("/api/admin/social-posts", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => { if (!response.ok) throw new Error("Nie udało się pobrać postów"); return response.json(); })
      .then((data: { posts?: any[] }) => setSocialPosts(data.posts ?? []))
      .catch((error) => { console.error(error); toast.error("Nie udało się pobrać postów Social Media"); });
  }, [authenticated]);

  const updateSocialPost = (index: number, patch: Record<string, unknown>) => {
    setSocialPosts((current) => current.map((item, itemIndex) => itemIndex === index
      ? { ...item, [socialLocale]: { ...item[socialLocale], ...patch } }
      : item));
  };

  const saveSocialPosts = async () => {
    setSavingSocialPosts(true);
    try {
      const response = await fetch("/api/admin/social-posts", { method: "PUT", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ posts: socialPosts }) });
      if (!response.ok) throw new Error("Zapis postów nie powiódł się");
      toast.success("Posty Social Media zapisano");
    } catch (error) { console.error(error); toast.error("Nie udało się zapisać postów"); }
    finally { setSavingSocialPosts(false); }
  };

  const addSocialPost = () => {
    const id = `post-${crypto.randomUUID()}`;
    setSocialPosts((current) => [...current, { id, pl: emptySocialPost("pl"), en: emptySocialPost("en") }]);
  };

  const moveSocialPost = (index: number, offset: -1 | 1) => {
    setSocialPosts((current) => {
      const target = index + offset;
      if (target < 0 || target >= current.length) return current;
      const reordered = [...current];
      [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
      return reordered;
    });
  };

  const uploadSocialPhoto = async (index: number, file: File, carousel = false) => {
    setUploadingImage(`social-${index}`);
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("Nie udało się zoptymalizować zdjęcia")), "image/webp", 0.82));
      const form = new FormData();
      form.append("file", blob, "social-post.webp");
      form.append("key", `social-${crypto.randomUUID()}`);
      const response = await fetch("/api/admin/site-settings", { method: "POST", credentials: "same-origin", body: form });
      const result = await response.json() as { url?: string };
      if (!response.ok || !result.url) throw new Error("Nie udało się przesłać zdjęcia");
      setSocialPosts((current) => current.map((item, itemIndex) => {
        if (itemIndex !== index) return item;
        const post = item[socialLocale];
        const media = carousel
          ? { ...post.media, images: [...(post.media?.images ?? []), result.url] }
          : { ...post.media, image: result.url };
        return { ...item, [socialLocale]: { ...post, media } };
      }));
      toast.success("Zdjęcie dodane do posta. Zapisz posty, aby opublikować zmianę.");
    } catch (error) { console.error(error); toast.error("Nie udało się przesłać zdjęcia"); }
    finally { setUploadingImage(null); }
  };

  const saveBookedCount = async (value: number) => {
    setBookedCount(value);
    setSavingSlots(true);
    try {
      const response = await fetch("/api/admin/site-settings", { method: "PATCH", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ bookedCount: value }) });
      if (!response.ok) throw new Error("Zapis nie powiódł się");
      toast.success("Status miejsc zaktualizowany na stronie");
    } catch (error) { console.error(error); toast.error("Nie udało się zapisać statusu miejsc"); }
    finally { setSavingSlots(false); }
  };

  const uploadSiteImage = async (key: string, file?: File) => {
    if (!file) return;
    setUploadingImage(key);
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const optimized = await new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Nie udało się zoptymalizować zdjęcia")), "image/webp", 0.82));
      const form = new FormData();
      form.append("file", optimized, `${key}.webp`);
      form.append("key", key);
      const upload = await fetch("/api/admin/site-settings", { method: "POST", credentials: "same-origin", body: form });
      const result = await upload.json() as { url?: string };
      if (!upload.ok || !result.url) throw new Error("Przesyłanie zdjęcia nie powiodło się");
      const save = await fetch("/api/admin/site-settings", { method: "PATCH", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ imageKey: key, imageUrl: result.url }) });
      if (!save.ok) throw new Error("Nie udało się zapisać zdjęcia");
      setImageUrls((current) => ({ ...current, [key]: result.url! }));
      toast.success("Zdjęcie podmienione");
    } catch (error) { console.error(error); toast.error("Nie udało się podmienić zdjęcia"); }
    finally { setUploadingImage(null); }
  };

  const filteredSubmissions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return submissions;

    return submissions.filter((submission) =>
      [
        submission.name,
        submission.email,
        submission.organization,
        submission.topic,
        submission.timeframe ?? "",
        submission.message ?? "",
        submission.status,
        submission.notes ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [query, submissions]);

  const updateSubmission = async (
    id: string,
    updates: { status?: string; notes?: string | null },
  ) => {
    try {
      const response = await fetch("/api/admin/submissions", {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id, ...updates }),
      });

      if (!response.ok) throw new Error(`Aktualizacja nie powiodła się: ${response.status}`);

      setSubmissions((prev) => prev.map((sub) => (sub.id === id ? { ...sub, ...updates } : sub)));
      toast.success("Zmiany zostały zapisane");
    } catch (error) {
      console.error(error);
      toast.error("Nie udało się zapisać zmian");
      throw error;
    }
  };

  const deleteSubmission = async (submission: Submission) => {
    const confirmed = window.confirm(
      `Usunąć zgłoszenie od ${submission.name} (${submission.organization})? Tej operacji nie można cofnąć.`,
    );
    if (!confirmed) return;

    try {
      const response = await fetch("/api/admin/submissions", {
        method: "DELETE",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: submission.id }),
      });

      if (!response.ok) throw new Error(`Usuwanie nie powiodło się: ${response.status}`);

      setSubmissions((prev) => prev.filter((sub) => sub.id !== submission.id));
      toast.success("Zgłoszenie zostało usunięte");
    } catch (error) {
      console.error(error);
      toast.error("Nie udało się usunąć zgłoszenia");
    }
  };

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/submissions", { credentials: "same-origin" });
      if (response.status === 401) {
        setAuthenticated(false);
        setSubmissions([]);
        return;
      }
      if (!response.ok) throw new Error(`Pobieranie zgłoszeń nie powiodło się: ${response.status}`);

      const payload = (await response.json()) as { submissions?: Submission[] };
      setSubmissions(payload.submissions ?? []);
    } catch (error) {
      console.error(error);
      toast.error("Nie udało się pobrać zgłoszeń");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    async function checkSession() {
      try {
        const response = await fetch("/api/admin/session", { credentials: "same-origin" });
        const payload = (await response.json()) as { authenticated?: boolean };
        if (cancelled) return;
        setAuthenticated(Boolean(payload.authenticated));
      } catch (error) {
        console.error(error);
      } finally {
        if (!cancelled) setCheckingSession(false);
      }
    }

    void checkSession();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (authenticated) void loadSubmissions();
  }, [authenticated]);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoggingIn(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (response.status === 401) {
        toast.error("Niepoprawne hasło");
        return;
      }
      if (response.status === 500) {
        toast.error("Panel admina nie ma ustawionych sekretów");
        return;
      }
      if (!response.ok) throw new Error(`Logowanie nie powiodło się: ${response.status}`);

      setPassword("");
      setAuthenticated(true);
      toast.success("Zalogowano");
    } catch (error) {
      console.error(error);
      toast.error("Nie udało się zalogować");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
      setAuthenticated(false);
      setSubmissions([]);
      setQuery("");
      toast.success("Wylogowano");
    } catch (error) {
      console.error(error);
      toast.error("Nie udało się wylogować");
    } finally {
      setLoggingOut(false);
    }
  };

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-warm px-6 text-ink">
        <div className="fixed right-4 top-4 md:right-8 md:top-6">
          <ThemeToggle locale="pl" />
        </div>
        <RefreshCw className="h-5 w-5 animate-spin text-clay" />
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-warm px-6 py-12 text-ink">
        <div className="fixed right-4 top-4 md:right-8 md:top-6">
          <ThemeToggle locale="pl" />
        </div>
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl border border-border bg-card p-7 shadow-soft"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-clay text-primary-foreground">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-black">Panel admina</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Wpisz hasło administratora, żeby zobaczyć zgłoszenia z formularza.
          </p>
          <label className="mt-6 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Hasło
          </label>
          <div className="mt-2 flex gap-2">
            <Input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              className="h-11 bg-warm"
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-11 w-11"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
          <Button type="submit" disabled={loggingIn} className="mt-5 h-11 w-full bg-clay">
            {loggingIn ? "Logowanie..." : "Zaloguj"}
          </Button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-warm px-4 py-6 text-ink md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-clay">Rodzynek.pl</p>
            <h1 className="mt-2 font-display text-3xl font-black">Zgłoszenia z formularza</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Jesteś zalogowany jako administrator. Widzisz ostatnie {submissions.length} wpisów z
              formularza kontaktowego.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ThemeToggle locale="pl" />
            <Button
              type="button"
              variant="outline"
              onClick={() => exportToCSV(filteredSubmissions)}
              disabled={filteredSubmissions.length === 0}
              className="bg-card"
            >
              <Download className="h-4 w-4" />
              Eksportuj CSV
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={loadSubmissions}
              disabled={loading}
              className="bg-card"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Odśwież
            </Button>
            <Button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="bg-clay text-primary-foreground hover:bg-clay/90"
            >
              <LogOut className="h-4 w-4" />
              {loggingOut ? "Wylogowywanie..." : "Wyloguj"}
            </Button>
          </div>
        </header>

        <section className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h2 className="font-display text-xl font-bold">Warsztaty i zdjęcia na stronie</h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label htmlFor="booked-slots" className="text-sm font-semibold">Zajęte miejsca (z 3):</label>
            <select id="booked-slots" value={bookedCount} disabled={savingSlots} onChange={(event) => void saveBookedCount(Number(event.target.value))} className="h-10 rounded-lg border border-border bg-warm px-3 text-sm">
              {[0, 1, 2, 3].map((count) => <option key={count} value={count}>{count}</option>)}
            </select>
            <span className="text-sm text-muted-foreground">Pozostałe {3 - bookedCount} miejsc. Zmiana jest publikowana od razu.</span>
          </div>
          <h3 className="mt-7 font-semibold">Zdjęcia</h3>
          <p className="mt-1 text-sm text-muted-foreground">Zdjęcia są zmniejszane do maksymalnie 2000 px i zapisywane jako zoptymalizowany WebP.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteImages.map((image) => <label key={image.key} className="flex items-center gap-3 rounded-xl border border-border p-3 text-sm">
              <img src={imageUrls[image.key] ?? image.path} alt="" className="h-14 w-14 rounded-lg object-cover" />
              <span className="min-w-0 flex-1 font-medium">{image.label}</span>
              <span className="shrink-0 rounded-lg bg-clay px-3 py-2 text-xs font-semibold text-primary-foreground">{uploadingImage === image.key ? "Wysyłanie…" : "Podmień"}</span>
              <input type="file" accept="image/*" disabled={uploadingImage !== null} className="sr-only" onChange={(event) => { void uploadSiteImage(image.key, event.target.files?.[0]); event.currentTarget.value = ""; }} />
            </label>)}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-clay">SOCIAL MEDIA</p><h2 className="mt-1 font-display text-xl font-bold">Posty na stronie</h2><p className="mt-1 text-sm text-muted-foreground">Edytuj treść po polsku i angielsku, kolejność postów oraz wszystkie dane i multimedia.</p></div>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" onClick={() => setSocialLocale("pl")} className={socialLocale === "pl" ? "border-clay bg-clay-soft" : "bg-card"}>Polski</Button>
              <Button type="button" variant="outline" onClick={() => setSocialLocale("en")} className={socialLocale === "en" ? "border-clay bg-clay-soft" : "bg-card"}>English</Button>
              <Button type="button" variant="outline" onClick={addSocialPost} className="bg-card"><Plus className="h-4 w-4" />Dodaj post</Button>
              <Button type="button" onClick={saveSocialPosts} disabled={savingSocialPosts} className="bg-clay text-primary-foreground">{savingSocialPosts ? "Zapisywanie…" : "Zapisz posty"}</Button>
            </div>
          </div>
          <div className="mt-5 space-y-4">
            {socialPosts.map((item, index) => {
              const post = item[socialLocale] ?? emptySocialPost(socialLocale);
              const media = post.media ?? { type: "image", image: "" };
              const caption = post.caption ?? {};
              const setCaption = (field: string, value: unknown) => updateSocialPost(index, { caption: { ...caption, [field]: value } });
              const setMedia = (field: string, value: unknown) => updateSocialPost(index, { media: { ...media, [field]: value } });
              return <article key={item.id} className="rounded-2xl border border-border p-4">
                <div className="mb-4 flex items-center justify-between"><h3 className="font-semibold">Post {index + 1} <span className="text-xs font-normal text-muted-foreground">· {socialLocale === "pl" ? "polski" : "angielski"}</span></h3><div className="flex items-center gap-1"><Button type="button" variant="ghost" size="icon" aria-label="Przenieś post wyżej" disabled={index === 0} onClick={() => moveSocialPost(index, -1)}><ArrowUp className="h-4 w-4" /></Button><Button type="button" variant="ghost" size="icon" aria-label="Przenieś post niżej" disabled={index === socialPosts.length - 1} onClick={() => moveSocialPost(index, 1)}><ArrowDown className="h-4 w-4" /></Button><Button type="button" variant="ghost" onClick={() => setSocialPosts((current) => current.filter((_, i) => i !== index))} className="text-destructive"><Trash2 className="h-4 w-4" />Usuń</Button></div></div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <SocialField label="Tytuł" value={post.title ?? ""} onChange={(value) => updateSocialPost(index, { title: value })} />
                  <SocialField label="Etykieta / tag" value={post.tag ?? ""} onChange={(value) => updateSocialPost(index, { tag: value })} />
                  <SocialField label="Data" value={post.date ?? ""} onChange={(value) => updateSocialPost(index, { date: value })} />
                  <SocialField label="Link do posta" value={post.url ?? ""} onChange={(value) => updateSocialPost(index, { url: value })} />
                  <SocialField label="Typ wyświetlany" value={post.type ?? "Post"} onChange={(value) => updateSocialPost(index, { type: value })} />
                  <SocialField label="Polubienia" value={post.likes ?? "0"} onChange={(value) => updateSocialPost(index, { likes: value })} />
                  <SocialField label="Komentarze" value={post.comments ?? "0"} onChange={(value) => updateSocialPost(index, { comments: value })} />
                  <SocialField label="Udostępnienia" value={post.shares ?? "0"} onChange={(value) => updateSocialPost(index, { shares: value })} />
                  <SocialField label="Ponowne publikacje" value={post.reposts ?? "0"} onChange={(value) => updateSocialPost(index, { reposts: value })} />
                  <label className="block text-xs font-semibold text-ink-soft">Rodzaj medium<select value={media.type ?? "image"} onChange={(event) => { const type = event.target.value; updateSocialPost(index, { media: type === "carousel" ? { type, images: [] } : type === "video" ? { type, video: "" } : { type, image: "" } }); }} className="mt-1 h-10 w-full rounded-lg border border-border bg-warm px-3 text-sm font-normal text-ink"><option value="image">Zdjęcie</option><option value="video">Wideo / rolka</option><option value="carousel">Karuzela zdjęć</option></select></label>
                  {media.type === "carousel" ? <div className="space-y-2">
                    <span className="block text-xs font-semibold text-ink-soft">Zdjęcia karuzeli</span>
                    {(Array.isArray(media.images) ? media.images : []).map((url: string, imageIndex: number) => <div key={`${item.id}-${socialLocale}-carousel-${imageIndex}`} className="flex gap-2">
                      <Input aria-label={`Adres zdjęcia ${imageIndex + 1}`} value={url} onChange={(event) => { const images = [...(Array.isArray(media.images) ? media.images : [])]; images[imageIndex] = event.target.value; setMedia("images", images); }} placeholder="https://…" className="h-10 bg-warm font-normal text-ink" />
                      <Button type="button" variant="outline" size="icon" aria-label={`Usuń zdjęcie ${imageIndex + 1}`} onClick={() => setMedia("images", (Array.isArray(media.images) ? media.images : []).filter((_: string, i: number) => i !== imageIndex))}><X className="h-4 w-4" /></Button>
                    </div>)}
                    <Button type="button" variant="outline" onClick={() => setMedia("images", [...(Array.isArray(media.images) ? media.images : []), ""])}><Plus className="h-4 w-4" />Dodaj adres zdjęcia</Button>
                    <label className="block text-xs font-semibold text-ink-soft">Wgraj zdjęcia do karuzeli<input type="file" accept="image/*" multiple disabled={uploadingImage !== null} className="mt-1 block w-full text-sm font-normal" onChange={(event) => { Array.from(event.target.files ?? []).forEach((file) => void uploadSocialPhoto(index, file, true)); event.currentTarget.value = ""; }} /></label>
                  </div> : <><SocialField label={media.type === "video" ? "Adres pliku wideo" : "Adres zdjęcia"} value={media.type === "video" ? (media.video ?? "") : (media.image ?? "")} onChange={(value) => setMedia(media.type === "video" ? "video" : "image", value)} />{media.type === "image" && <label className="block text-xs font-semibold text-ink-soft">Wgraj zdjęcie<input type="file" accept="image/*" className="mt-1 block w-full text-sm font-normal" onChange={(event) => { const file = event.target.files?.[0]; if (file) void uploadSocialPhoto(index, file); event.currentTarget.value = ""; }} /></label>}</>}
                  {media.type === "video" && <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" checked={Boolean(media.showFullFrame)} onChange={(event) => setMedia("showFullFrame", event.target.checked)} />Pokaż całe wideo bez przycinania</label>}
                  <SocialField label="Krótki opis" multiline value={post.excerpt ?? ""} onChange={(value) => updateSocialPost(index, { excerpt: value })} />
                  <SocialField label="Treść rozwijana (akapity, jeden na linię)" multiline value={(caption.paragraphs ?? []).join("\n")} onChange={(value) => setCaption("paragraphs", value.split("\n"))} />
                  <SocialField label="Tekst przed podziękowaniem" multiline value={caption.creditBefore ?? ""} onChange={(value) => setCaption("creditBefore", value)} />
                  <SocialField label="Nazwa oznaczonego profilu" value={caption.creditLabel ?? "@fundacja_edukabe"} onChange={(value) => setCaption("creditLabel", value)} />
                  <SocialField label="Link oznaczonego profilu" value={caption.creditUrl ?? "https://www.instagram.com/fundacja_edukabe/"} onChange={(value) => setCaption("creditUrl", value)} />
                  <SocialField label="Tekst po podziękowaniu" multiline value={caption.creditAfter ?? ""} onChange={(value) => setCaption("creditAfter", value)} />
                </div>
              </article>;
            })}
            {socialPosts.length === 0 && <p className="rounded-xl bg-warm p-5 text-sm text-muted-foreground">Brak postów. Dodaj pierwszy post przyciskiem powyżej.</p>}
          </div>
        </section>

        <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Szukaj po nazwie, e-mailu, organizacji lub treści..."
            className="h-11 max-w-xl bg-card"
          />
          <div className="text-sm text-muted-foreground">
            Wyniki: {filteredSubmissions.length} / {submissions.length}
          </div>
        </div>

        <section className="mt-5 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="bg-clay-soft/50 text-xs uppercase tracking-wide text-ink-soft">
                <tr>
                  <th className="px-4 py-3 font-semibold w-[10%]">Data</th>
                  <th className="px-4 py-3 font-semibold w-[15%]">Osoba</th>
                  <th className="px-4 py-3 font-semibold w-[15%]">Organizacja</th>
                  <th className="px-4 py-3 font-semibold w-[12%]">Temat</th>
                  <th className="px-4 py-3 font-semibold w-[10%]">Termin</th>
                  <th className="px-4 py-3 font-semibold w-[18%]">Wiadomość</th>
                  <th className="px-4 py-3 font-semibold w-[10%]">Status</th>
                  <th className="px-4 py-3 font-semibold w-[10%]">Notatki</th>
                  <th className="px-4 py-3 font-semibold w-[5%]">Akcje</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map((submission) => (
                  <tr key={submission.id} className="border-t border-border align-top">
                    <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                      {formatDate(submission.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{submission.name}</div>
                      <a
                        href={`mailto:${submission.email}`}
                        className="text-sm text-clay underline-offset-4 hover:underline"
                      >
                        {submission.email}
                      </a>
                    </td>
                    <td className="px-4 py-3">{submission.organization}</td>
                    <td className="px-4 py-3">{submission.topic}</td>
                    <td className="px-4 py-3 font-medium text-clay">
                      {submission.timeframe || "-"}
                    </td>
                    <td className="max-w-md px-4 py-3 text-muted-foreground">
                      {submission.message || "-"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusSelector
                        status={submission.status}
                        onChange={(newStatus) =>
                          updateSubmission(submission.id, { status: newStatus })
                        }
                      />
                    </td>
                    <td className="px-4 py-3 max-w-[240px]">
                      <EditableNotes
                        id={submission.id}
                        initialNotes={submission.notes}
                        onSave={(id, nextNotes) => updateSubmission(id, { notes: nextNotes })}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={`Usuń zgłoszenie od ${submission.name}`}
                        title="Usuń zgłoszenie"
                        onClick={() => deleteSubmission(submission)}
                        className="h-9 w-9 border-destructive/25 bg-card text-destructive hover:border-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {loading && (
                  <tr>
                    <td className="px-4 py-10 text-center text-muted-foreground" colSpan={9}>
                      Ładowanie zgłoszeń...
                    </td>
                  </tr>
                )}
                {!loading && filteredSubmissions.length === 0 && (
                  <tr>
                    <td className="px-4 py-10 text-center text-muted-foreground" colSpan={9}>
                      Brak zgłoszeń do wyświetlenia.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
