export const siteImages = [
  { key: "hero-workshop", label: "Zdjęcie główne: warsztaty", path: "/hero/warsztaty.jpg" },
  { key: "hero-backstage", label: "Zdjęcie główne: kulisy", path: "/hero/kulisy.jpg" },
  { key: "team-kornelia", label: "Kornelia", path: "/team/kornelia-labieniec.jpg" },
  { key: "team-iwo", label: "Iwo", path: "/team/iwo-nalbach.jpg" },
  { key: "team-zuzanna", label: "Zuzanna", path: "/team/zuzanna-malinowska.jpg" },
  { key: "team-lena", label: "Lena", path: "/team/lena-dlogosz.jpg" },
  { key: "instagram-profile", label: "Profilowe Instagram", path: "/instagram/profilowe.jpg" },
  ...Array.from({ length: 6 }, (_, index) => ({ key: `instagram-carousel-${index + 1}`, label: `Karuzela Instagram ${index + 1}`, path: `/instagram/karuzela-${index + 1}.jpg` })),
  { key: "instagram-parzeczew", label: "Post Instagram: Parzęczew", path: "/instagram/post-parzeczew.jpg" },
  { key: "instagram-workshops", label: "Post Instagram: warsztaty", path: "/instagram/post-warsztaty.jpg" },
  { key: "instagram-announcement", label: "Post Instagram: zapowiedź", path: "/instagram/post-zapowiedz.jpg" },
] as const;

export type SiteImageKey = (typeof siteImages)[number]["key"];
