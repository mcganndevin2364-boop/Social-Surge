import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base="https://postivo.app"; return ["","/dashboard","/dashboard/composer","/dashboard/calendar","/dashboard/analytics","/dashboard/accounts"].map(path=>({url:`${base}${path}`,lastModified:new Date()})); }
