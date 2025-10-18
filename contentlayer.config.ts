import { defineDocumentType, makeSource } from "contentlayer/source-files";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

export const CaseStudy = defineDocumentType(() => ({
  name: "CaseStudy",
  filePathPattern: `work/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    excerpt: { type: "string", required: true },
    publishedAt: { type: "date", required: true },
    client: { type: "string", required: true },
    services: { type: "list", of: { type: "string" }, required: true },
    industries: { type: "list", of: { type: "string" }, required: true },
    coverImage: {
      type: "nested",
      required: true,
      fields: {
        src: { type: "string", required: true },
        alt: { type: "string", required: true },
        width: { type: "number", required: true },
        height: { type: "number", required: true }
      }
    },
    heroVideo: { type: "string", required: false },
    metrics: {
      type: "list",
      of: {
        type: "nested",
        fields: {
          label: { type: "string", required: true },
          value: { type: "string", required: true }
        }
      },
      required: false
    },
    gallery: {
      type: "list",
      of: {
        type: "nested",
        fields: {
          src: { type: "string", required: true },
          alt: { type: "string", required: true },
          width: { type: "number", required: true },
          height: { type: "number", required: true }
        }
      },
      required: false
    },
    seo: {
      type: "nested",
      fields: {
        title: { type: "string", required: false },
        description: { type: "string", required: false },
        image: { type: "string", required: false }
      },
      required: false
    }
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.replace(/^work\//, "")
    },
    url: {
      type: "string",
      resolve: (doc) => `/work/${doc._raw.flattenedPath.replace(/^work\//, "")}`
    }
  }
}));

export default makeSource({
  contentDirPath: "content",
  documentTypes: [CaseStudy],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug]
  }
});
