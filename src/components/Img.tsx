import Image, { type ImageProps } from "next/image";

/**
 * Thin wrapper over next/image.
 *
 * While imagery is still served from ATI's existing Webflow CDN, remote
 * sources render *unoptimized* — meaning the browser fetches them directly,
 * exactly as the current site does today. Routing them through Next's image
 * optimizer instead would make the fetch server-side, and the CDN rejects
 * those with a 403 (verified). Optimizing an asset you are about to replace
 * buys nothing anyway.
 *
 * Once the images are downloaded into `public/images/`, every `src` becomes a
 * local path, `remote` is always false, full optimization kicks back in
 * automatically, and this file can be deleted in favour of importing
 * `next/image` directly.
 */
export default function Img({ unoptimized, ...props }: ImageProps) {
  const remote =
    typeof props.src === "string" && props.src.startsWith("http");

  return (
    /* `alt` is forwarded via props and is required by ImageProps, so TypeScript
       enforces it at every call site — the a11y rule just can't see through the
       spread. */
    // eslint-disable-next-line jsx-a11y/alt-text
    <Image {...props} unoptimized={unoptimized ?? remote} />
  );
}
