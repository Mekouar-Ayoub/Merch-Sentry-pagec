import { useLocation } from "react-router-dom";
import useSeo from "./useSeo";

const PUBLIC: Record<string, string> = {
  "/": "Merch Sentry - Connexion",
  "/visiteurs": "Merch Sentry - Catalogue des articles",
  "/avis/clients": "Merch Sentry - Avis clients",
};

export default function RouteSeo() {
  const { pathname } = useLocation();
  const title = PUBLIC[pathname];
  useSeo(title ?? "Merch Sentry", !!title);
  return null;
}
