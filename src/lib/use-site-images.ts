import { useEffect, useState } from "react";

type Images = Record<string, string>;
export function useSiteImages() {
  const [images, setImages] = useState<Images>({});
  useEffect(() => {
    let active = true;
    const load = () => fetch("/api/site-settings", { cache: "no-store" }).then((response) => response.json()).then((data) => {
      if (active && data.images && typeof data.images === "object") setImages(data.images);
    }).catch(() => undefined);
    void load();
    const interval = window.setInterval(load, 15000);
    return () => { active = false; window.clearInterval(interval); };
  }, []);
  return images;
}
