import { useEffect } from "react";

// Titre + robots par page (SPA : pas de rendu serveur).
export default function useSeo(title: string, indexable = false) {
  useEffect(() => {
    document.title = title;
    let m = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!m) {
      m = document.createElement("meta");
      m.name = "robots";
      document.head.appendChild(m);
    }
    m.content = indexable ? "index,follow" : "noindex,nofollow";
  }, [title, indexable]);
}
