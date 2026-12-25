import { siteConfig } from "../config/site";
import { routes } from "../lib/navigation";
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const [first, ...last] = siteConfig.name.split(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${last.join(" ")};${first};;;Lic.`,
    `FN:Lic. ${siteConfig.name}`,
    "TITLE:Abogado",
    "TEL;TYPE=WORK,VOICE:+52" + siteConfig.phone.replace(/\D/g, ""),
    ...siteConfig.emails.map(email => "EMAIL:" + email),
    "URL:" + new URL(routes.home, import.meta.env.PUBLIC_SITE_URL || site).href,
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  });
};
