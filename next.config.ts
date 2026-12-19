import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // For trail photos; the home cover is pre-encoded (see README). They use
    // the default quality, 75, so `qualities` needs no entry. AVIF first, for
    // browsers that accept it: about half the size of WebP. Each format is
    // encoded on its first request and cached separately (on Netlify its Image
    // CDN does the encoding, and may pick WebP).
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
