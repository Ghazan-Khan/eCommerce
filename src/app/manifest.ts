import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "VR Store", short_name: "VR Store", description: "Premium VR accessories and gaming essentials.", start_url: "/", display: "standalone", background_color: "#09090b", theme_color: "#8b5cf6", icons: [] };
}
