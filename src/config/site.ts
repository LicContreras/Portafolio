export const siteConfig = {
  name: "RAMSÉS CONTRERAS",
  title: "RAMSÉS CONTRERAS | Abogado Digital",
  description:
    "Abogado especializado en Propiedad Intelectual y Derecho Digital. Egresado UNAM FES Aragón. Litigio digital, protección de activos y consultoría legal-tech.",
  role: "Abogado Digital | Propiedad Intelectual",
  phone: "55 1947 6755",
  emails: ["liccolre@gmail.com"],
  location: "CDMX, México",
  linkedinUrl: "https://www.linkedin.com/in/ram-contr/",
  githubUrl: "https://github.com/LicContreras",
  profileImage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBtpiwylWdhZumsw0lQZ8BLmI1uwzw_0-X6cmeos37cMiHd-VJrWQRz75F6vpY6ysHzM0QQvhIjdUNJK2V38SvMHKejTZh-WcDC3QgN4NrMUfIbq7JYIuTgAOgNiaakFe3j2590p_YeZFFquO4luoGzOaO2q84FG7c2SwH0EqO6h1dRbL-VElU7qtAlYGqGYKYHF_y14WB4GAaeoBFhegN3UtSP4WgGS_H6PeDwQz0k1zioiy1zds3ze4WkqJnCPvgdQPDwM4tJooY",
  mapImage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCGTist3YvNOlVLj-qv8KTYz8ckN0mssxfQsd0XZyHNYyf5Fn1hdsXyYLsiRmYFXAu6lKpvZycngNtsW7DIqyPOh7VsyjCSPmPf8CofrmWOCi30aN00CJWMMSbjJsI8sNM-sPMgHqPBO2nSo1Vdl2b5AHYPB9pkJJ5jPcO8158Q6wlJygQBmUl2TnXo9RGBp-KAp234R9T91gZHK-5JF-XS56TIZrImI15yLm572SkR3W0g7SOAppssUjc6CG6E1fF-qau7GXbCBgM",
  experienceImage:
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
  educationImage:
    "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
  skillsImage:
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
};

export function getSiteOrigin(): string {
  const fromEnv = import.meta.env.PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  const site = import.meta.env.SITE ?? "https://CesarEduL.github.io";
  const base = import.meta.env.BASE_URL ?? "/";
  return new URL(base, site).href.replace(/\/$/, "");
}
