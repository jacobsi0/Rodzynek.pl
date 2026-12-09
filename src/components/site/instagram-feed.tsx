import { useState, useEffect, useRef } from "react";
import {
  Instagram,
  Heart,
  MessageCircle,
  Send,
  ExternalLink,
  Sparkles,
  Layers,
  Video,
  Image as ImageIcon,
  Volume2,
  VolumeX,
  Repeat2,
  ChevronDown,
} from "lucide-react";
import { publicContent, type Locale } from "@/lib/public-content";
import { SectionLabel, SectionTitle } from "./shell";
import { useSiteImages } from "@/lib/use-site-images";

function CarouselMedia({ images, resolveImage }: { images: readonly string[]; resolveImage: (path: string) => string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [images]);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-900">
      {images.map((src, idx) => (
        <img
          key={src}
          src={resolveImage(src)}
          alt={`Zdjęcie ${idx + 1}`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
            idx === currentIndex
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105 pointer-events-none"
          }`}
        />
      ))}

      {/* Wskaźnik kropek karuzeli */}
      <div className="absolute bottom-2.5 inset-x-0 flex justify-center gap-1.5 z-10">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Przejdź do zdjęcia ${idx + 1}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentIndex(idx);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-5 bg-white shadow" : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Znacznik liczby zdjęć */}
      <div className="absolute top-2.5 right-2.5 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">
        {currentIndex + 1}/{images.length}
      </div>
    </div>
  );
}

function ReelMedia({
  videoSrc,
  label,
  muteLabel,
  unmuteLabel,
  showFullFrame,
}: {
  videoSrc: string;
  label: string;
  muteLabel: string;
  unmuteLabel: string;
  showFullFrame?: boolean;
}) {
  const [muted, setMuted] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (shouldLoad) {
      videoRef.current?.play().catch(() => undefined);
    }
  }, [shouldLoad]);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  return (
    <div ref={containerRef} className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-950 group/reel">
      <video
        ref={videoRef}
        src={shouldLoad ? videoSrc : undefined}
        autoPlay={shouldLoad}
        loop
        muted={muted}
        playsInline
        preload="metadata"
        className={`h-full w-full ${showFullFrame ? "object-contain" : "object-cover"}`}
      />

      {/* Przycisk wyciszania / włączania dźwięku */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? unmuteLabel : muteLabel}
        title={muted ? unmuteLabel : muteLabel}
        className="absolute bottom-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur transition hover:scale-110 hover:bg-black/85"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-clay" />}
      </button>

      {/* Wskaźnik wideo / rolki */}
      <div className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">
        <Video className="h-3 w-3" />
        <span>{label}</span>
      </div>
    </div>
  );
}

function StaticMedia({ imageSrc, alt }: { imageSrc: string; alt: string }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-900">
      <img
        src={imageSrc}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

export function InstagramFeed({ locale = "pl" }: { locale?: Locale }) {
  const t = publicContent[locale].instagram;
  const [showAllPosts, setShowAllPosts] = useState(false);
  const overrides = useSiteImages();
  const [managedPosts, setManagedPosts] = useState<any[] | null>(null);
  useEffect(() => {
    let active = true;
    const loadPosts = () => fetch("/api/site-settings", { cache: "no-store" }).then((response) => response.json()).then((data) => {
      if (active && Array.isArray(data.instagramPosts)) setManagedPosts(data.instagramPosts);
    }).catch(() => undefined);
    void loadPosts();
    const interval = window.setInterval(loadPosts, 15000);
    return () => { active = false; window.clearInterval(interval); };
  }, []);
  const posts = managedPosts ? managedPosts.map((item) => item[locale]).filter(Boolean) : t.posts;
  const visiblePosts = showAllPosts ? posts : posts.slice(0, 4);
  const resolveImage = (path: string) => {
    const carousel = path.match(/karuzela-(\d+)\.jpg$/);
    if (carousel) return overrides[`instagram-carousel-${carousel[1]}`] ?? path;
    if (path.endsWith("profilowe.jpg")) return overrides["instagram-profile"] ?? path;
    if (path.endsWith("post-parzeczew.jpg")) return overrides["instagram-parzeczew"] ?? path;
    if (path.endsWith("post-warsztaty.jpg")) return overrides["instagram-workshops"] ?? path;
    if (path.endsWith("post-zapowiedz.jpg")) return overrides["instagram-announcement"] ?? path;
    return path;
  };

  const typeIcons: Record<string, React.ReactNode> = {
    Karuzela: <Layers className="h-3.5 w-3.5" />,
    Carousel: <Layers className="h-3.5 w-3.5" />,
    Rolka: <Video className="h-3.5 w-3.5" />,
    Reel: <Video className="h-3.5 w-3.5" />,
    Post: <ImageIcon className="h-3.5 w-3.5" />,
  };

  return (
    <section className="site-mesh relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="reveal mx-auto flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div className="text-center md:text-left">
            <SectionLabel>{t.label}</SectionLabel>
            <SectionTitle>
              {t.titleBefore}
              <em className="italic text-clay">{t.titleEmphasis}</em>
            </SectionTitle>
            <p className="mt-3 max-w-xl text-base text-muted-foreground">{t.subtitle}</p>
          </div>

          <a
            href={t.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] px-6 py-3 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:opacity-95 hover:shadow-elev hover:-translate-y-0.5"
          >
            <Instagram className="h-4.5 w-4.5" />
            {t.followButton}
            <ExternalLink className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Siatka postów */}
        <div id="instagram-post-grid" className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visiblePosts.map((post: any, i: number) => (
            <article
              key={post.title}
              className={`reveal group relative isolate flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-clay/40 hover:shadow-elev ${showAllPosts || i < 4 ? "is-visible" : ""}`}
              style={{ transitionDelay: `${Math.min(i, 4) * 60}ms` }}
            >
              <div>
                {/* Nagłówek posta */}
                <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={resolveImage("/instagram/profilowe.jpg")}
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="h-7 w-7 shrink-0 rounded-full object-cover"
                    />
                    <div>
                      <span className="block text-xs font-bold leading-none text-foreground">
                        rodzynekedu
                      </span>
                      {post.date && (
                        <span className="text-[10px] text-muted-foreground">{post.date}</span>
                      )}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-warm px-2 py-0.5 text-[10px] font-semibold text-ink-soft">
                    {typeIcons[post.type] ?? <Sparkles className="h-3 w-3" />}
                    {post.type}
                  </span>
                </div>

                {/* Multimedia: Karuzela / Rolka Wideo / Zdjęcie statyczne */}
                <div className="mt-3">
                  {post.media?.type === "carousel" && <CarouselMedia images={post.media.images} resolveImage={resolveImage} />}
                  {post.media?.type === "video" && (
                    <ReelMedia
                      videoSrc={post.media.video}
                      label={post.type}
                      muteLabel={t.mute}
                      unmuteLabel={t.unmute}
                      showFullFrame={"showFullFrame" in post.media && post.media.showFullFrame}
                    />
                  )}
                  {post.media?.type === "image" && (
                    <StaticMedia imageSrc={resolveImage(post.media.image)} alt={post.title} />
                  )}
                </div>

                {/* Tytuł i opis */}
                <div className="mt-3.5">
                  <span className="inline-block rounded-full bg-clay-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-clay">
                    {post.tag}
                  </span>
                  <h4 className="mt-2 font-display text-sm font-bold leading-snug text-foreground group-hover:text-clay transition-colors line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                  {"caption" in post && (
                    <details className="relative z-10 mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      <summary className="w-fit cursor-pointer font-semibold text-clay hover:underline">
                        {t.readMore}
                      </summary>
                      <div className="mt-2 space-y-2">
                        {post.caption.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {(post.caption.creditBefore || post.caption.creditAfter || post.caption.creditLabel) && (
                          <p>
                            {post.caption.creditBefore}
                            <a
                              href={post.caption.creditUrl ?? "https://www.instagram.com/fundacja_edukabe/"}
                              target="_blank"
                              rel="noreferrer"
                              className="font-semibold text-clay underline"
                            >
                              {post.caption.creditLabel ?? "@fundacja_edukabe"}
                            </a>
                            {post.caption.creditAfter}
                          </p>
                        )}
                      </div>
                    </details>
                  )}
                </div>
              </div>

              {/* Dolna belka interakcji (lajki, komentarze i podania dalej) */}
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex items-center gap-1 text-rose-500 font-medium"
                    title={t.likesLabel}
                  >
                    <Heart className="h-3.5 w-3.5 fill-rose-500" />
                    {post.likes}
                  </span>
                  <span
                    className="flex items-center gap-1 text-muted-foreground"
                    title={t.commentsLabel}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {post.comments ?? "0"}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground" title={t.repostsLabel}>
                    <Repeat2 className="h-3.5 w-3.5" />
                    {post.reposts ?? "0"}
                  </span>
                  <span
                    className="flex items-center gap-1 text-muted-foreground"
                    title={t.sharesLabel}
                  >
                    <Send className="h-3.5 w-3.5" />
                    {post.shares ?? "0"}
                  </span>
                </div>
                <a
                  href={post.url ?? t.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.openOnInstagram} – ${post.title}`}
                  className="flex items-center gap-1 text-[11px] font-semibold text-clay after:absolute after:inset-0 group-hover:underline focus-visible:underline"
                >
                  {t.openOnInstagram} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
        {posts.length > 4 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              aria-expanded={showAllPosts}
              aria-controls="instagram-post-grid"
              onClick={() => setShowAllPosts((visible) => !visible)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-clay shadow-soft transition hover:border-clay/40 hover:bg-clay-soft"
            >
              {showAllPosts ? t.showFewerPosts : t.showAllPosts}
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${showAllPosts ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
