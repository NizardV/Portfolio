import Link from "next/link";

const LINK = /(\[[^\]]+\]\([^)]+\))/;
const LINK_PARTS = /^\[([^\]]+)\]\(([^)]+)\)$/;
const linkClass = "break-words text-cyan-300 underline underline-offset-4 hover:text-cyan-200";

/** Plain text with `[label](href)` links. */
export default function RichText({ text }: { text: string }) {
  return text.split(LINK).map((part) => {
    const match = LINK_PARTS.exec(part);
    if (!match) return part;
    const [, label, href] = match;
    if (href.startsWith("/")) return <Link key={part} href={href} className={linkClass}>{label}</Link>;
    const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return <a key={part} href={href} className={linkClass} {...external}>{label}</a>;
  });
}
