import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next only serves qualities listed here; 60 is for the home cover, which
    // sits under a dark gradient.
    qualities: [60, 75],
    // AVIF first, for browsers that accept it: the home cover is about a third
    // the size of the WebP version. Each format is encoded on its first request
    // and cached separately.
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Chakra's docs recommend this so only the components a page uses are bundled.
    optimizePackageImports: ["@chakra-ui/react"],
    // Puts the site's stylesheets in a <style> tag in the HTML instead of
    // <link>ed files, so the first paint doesn't wait on extra requests.
    // Chakra's styles already arrive inline (Emotion writes them during the
    // server render); what's left (fonts, a few CSS modules) is about 2 KB, so
    // resending it with every page costs little.
    inlineCss: true,
  },
};

export default nextConfig;
