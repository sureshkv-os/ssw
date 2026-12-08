// Custom next/image loader for static export on GitHub Pages.
// `unoptimized` would drop the basePath from local image src's, so instead we
// serve the original files and prepend the basePath ourselves in production.
const prefix = process.env.NODE_ENV === "production" ? "/ssw" : ""

export default function imageLoader({ src }: { src: string }): string {
  if (/^https?:\/\//.test(src)) return src
  return `${prefix}${src}`
}
