/**
 * The ATI lockup — globe mark, rule, wordmark.
 *
 * The supplied artwork is a single *white* PNG, but the header renders over
 * both the dark hero and a solid white bar. Rather than keep two colourways in
 * sync, the file is applied as a mask: its alpha channel carries the shape and
 * `currentColor` fills it, so the lockup simply inherits whatever text colour
 * its container sets — and transitions between them like the rest of the nav.
 *
 * Height comes from the caller; the width follows from the artwork's ratio.
 */
export default function Logo({
  className = "",
  label = "American Trading International",
}: {
  className?: string;
  /** Pass `null` when an ancestor (e.g. the home link) already names it. */
  label?: string | null;
}) {
  return (
    <span
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      className={`block bg-current ${className}`}
      style={{
        aspectRatio: "2568 / 801",
        WebkitMaskImage: "url(/ati-logo.png)",
        maskImage: "url(/ati-logo.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "left center",
        maskPosition: "left center",
      }}
    />
  );
}
