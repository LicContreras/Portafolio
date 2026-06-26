import { assetUrl } from "./assets";

export const routes = {
  home: assetUrl(""),
  experiencia: assetUrl("experiencia/"),
  estudios: assetUrl("estudios/"),
  habilidades: assetUrl("habilidades/"),
  contacto: assetUrl("contacto/"),
} as const;

export type RouteId = "home" | "experiencia" | "estudios" | "habilidades" | "contacto";

export function getActiveRoute(pathname: string, basePath: string): RouteId {
  const base = basePath.replace(/\/$/, "");
  let path = pathname;
  if (base && path.startsWith(base)) {
    path = path.slice(base.length);
  }
  path = path.replace(/^\/+|\/+$/g, "");
  if (!path || path === "index.html") return "home";

  const segment = path.split("/")[0];
  if (segment === "experiencia") return "experiencia";
  if (segment === "estudios") return "estudios";
  if (segment === "habilidades") return "habilidades";
  if (segment === "contacto") return "contacto";
  return "home";
}

export interface NavLink {
  href: string;
  label: string;
  icon: string;
  routeId: RouteId;
}

export const navLinks: NavLink[] = [
  { href: routes.home, label: "Perfil", icon: "shield_person", routeId: "home" },
  { href: routes.experiencia, label: "Leyes", icon: "gavel", routeId: "experiencia" },
  { href: routes.estudios, label: "Estudios", icon: "school", routeId: "estudios" },
  { href: routes.habilidades, label: "Habilidades", icon: "bolt", routeId: "habilidades" },
  { href: routes.contacto, label: "Contacto", icon: "alternate_email", routeId: "contacto" },
];
