import { assetUrl } from "./assets";

export const routes = {
  home: assetUrl(""),
  experiencia: assetUrl("experiencia/"),
  estudios: assetUrl("estudios/"),
  habilidades: assetUrl("habilidades/"),
  contacto: assetUrl("contacto/"),
} as const;
