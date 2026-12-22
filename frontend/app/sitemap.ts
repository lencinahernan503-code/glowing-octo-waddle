import { MetadataRoute } from "next";

const BASE = "https://frontend-amber-ten-79.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/explorar`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.9 },
    { url: `${BASE}/auth/register`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...["remeras", "pantalones", "vestidos", "camperas", "buzos", "calzado", "accesorios", "bijouterie", "deportiva", "interior"]
      .map((category) => ({
        url: `${BASE}/explorar?categoria=${category}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.7,
      })),
  ];
}
