import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl=process.env.NEXT_PUBLIC_SITE_URL || "https://lizpak.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths=["/","/about","/services","/patient-information","/contact","/privacy"];
  return paths.map((path)=>({url:`${siteUrl}${path}`,changeFrequency:path==="/"?"monthly":"yearly",priority:path==="/"?1:0.7}));
}
