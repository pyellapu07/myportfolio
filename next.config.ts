import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Next 15.3+ only honours `quality` values listed here; anything else
     * silently falls back to 75. The case study figures ask for 90, which
     * matters because they are dense UI screenshots where WebP ringing shows
     * up on 1px hairlines and small type.
     */
    qualities: [75, 90],
  },
  async redirects() {
    return [
      // The summer Materials work now lives inside the Inventory story.
      { source: "/work/jeevy-os/materials-procurement", destination: "/work/jeevy-os/inventory-revamp", permanent: true },
      // First-generation engine pages, superseded by the current stories. Old write-ups live in Notion.
      { source: "/work/jeevy-os/shop-kiosk-feedback", destination: "/work/jeevy-os/my-workspace", permanent: true },
      { source: "/work/jeevy-os/tasking-cpm-engine", destination: "/work/jeevy-os/bom-trees-tasking", permanent: true },
      { source: "/work/jeevy-os/deliverables-map-dashboard", destination: "/work/jeevy-os/command-center", permanent: true },
      { source: "/work/jeevy-os/industrial-design-system", destination: "/work/jeevy-os#decisions", permanent: true },
      { source: "/work/jeevy-os/blueprint-cad-manager", destination: "/work/jeevy-os", permanent: true },
    ];
  },
};

export default nextConfig;
