const { withContentlayer } = require('next-contentlayer');

/** @type {import('next').NextConfig} */
const config = {
  experimental: {
    mdxRs: true,
    turbo: {
      rules: {
        "\.mdx$": ["mdx"]
      }
    }
  },
  images: {
    formats: ["image/avif", "image/webp"]
  }
};

module.exports = withContentlayer(config);
