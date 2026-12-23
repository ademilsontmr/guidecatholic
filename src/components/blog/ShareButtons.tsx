import { useEffect, useState, type MouseEvent } from "react";
import { useLocation } from "react-router-dom";
import { Check, Link2, Mail, Share2 } from "lucide-react";

const SITE = "https://guidecatholic.com";

/** Article-specific invitations for the end-of-article share block. */
const SHARE_PROMPTS: Record<string, string> = {
  "do-animals-go-to-heaven-catholic": "Know someone grieving a pet? Share this with them.",
};
const DEFAULT_PROMPT = "Found this helpful? Share it with someone who would appreciate it.";

type Network = "whatsapp" | "telegram" | "facebook" | "x" | "email";

function shareHref(network: Network, url: string, title: string, message = title): string {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(message);
  switch (network) {
    case "whatsapp":
      return `https://wa.me/?text=${message ? `${t}%20` : ""}${u}`;
    case "telegram":
      return `https://t.me/share/url?url=${u}${message ? `&text=${t}` : ""}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case "x":
      return `https://x.com/intent/post?url=${u}${message ? `&text=${t}` : ""}`;
    case "email":
      return `mailto:?subject=${encodeURIComponent(title)}&body=${message ? `${t}%0A%0A` : ""}${u}`;
  }
}

/** The page title without the site suffix, read when the reader clicks (Helmet sets it after render). */
function pageTitle(): string {
  return document.title.replace(/\s*\|\s*Guide Catholic\s*$/, "").trim();
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.41 9.41 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2 .52 3.96 1.52 5.69L.55 23.63l6.05-1.59a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.07z" />
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M11.94 0C5.35 0 0 5.35 0 11.94s5.35 11.94 11.94 11.94 11.94-5.35 11.94-11.94S18.53 0 11.94 0zm5.54 8.12-1.82 8.6c-.14.61-.5.76-1.01.47l-2.79-2.06-1.35 1.3c-.15.15-.27.27-.56.27l.2-2.83 5.16-4.66c.22-.2-.05-.31-.35-.11L8.6 13.12l-2.75-.86c-.6-.19-.61-.6.13-.89l10.73-4.14c.5-.18.93.12.77.89z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
  </svg>
);

const NETWORKS: { id: Network; label: string; Icon: () => JSX.Element }[] = [
  { id: "whatsapp", label: "Share on WhatsApp", Icon: WhatsAppIcon },
  { id: "telegram", label: "Share on Telegram", Icon: TelegramIcon },
  { id: "facebook", label: "Share on Facebook", Icon: FacebookIcon },
  { id: "x", label: "Share on X", Icon: XIcon },
  { id: "email", label: "Share by email", Icon: () => <Mail className="w-4 h-4" aria-hidden="true" /> },
];

interface ShareButtonsProps {
  /** "inline": small icons beside the byline. "block": the end-of-article invitation. */
  variant?: "inline" | "block";
  /** Invitation shown in the block variant; defaults to the per-article prompt. */
  prompt?: string;
  /** Extra classes for the inline row, e.g. "justify-center" under a centered header. */
  className?: string;
  /** Page to share, when it is not the current one. */
  url?: string;
  /** Message sent with the link, e.g. a verse; defaults to the page title. */
  text?: string;
}

export function ShareButtons({ variant = "inline", prompt, className = "", url: sharedUrl, text }: ShareButtonsProps) {
  const { pathname } = useLocation();
  const url = sharedUrl ?? `${SITE}${pathname}`;
  const slug = pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1] ?? "";
  // The native share sheet exists only in the browser; decide after mount so the prerendered HTML matches.
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const nativeShare = async () => {
    try {
      await navigator.share({ title: pageTitle(), text, url });
    } catch {
      // The reader closed the share sheet.
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  // Add the article title to the link at click time, once Helmet has set it.
  const withTitle = (network: Network) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = shareHref(network, url, pageTitle(), text);
  };

  const block = variant === "block";
  const iconClass = block
    ? "inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background text-text-muted hover:text-accent hover:border-accent transition-colors"
    : "inline-flex items-center justify-center w-8 h-8 rounded-full text-text-muted hover:text-accent hover:bg-accent/10 transition-colors";

  const icons = (
    <>
      {NETWORKS.map(({ id, label, Icon }) => (
        <a
          key={id}
          href={shareHref(id, url, "", text)}
          onClick={withTitle(id)}
          target={id === "email" ? undefined : "_blank"}
          rel="noopener noreferrer nofollow"
          aria-label={label}
          title={label}
          className={iconClass}
        >
          <Icon />
        </a>
      ))}
      <button type="button" onClick={copyLink} aria-label="Copy link" title="Copy link" className={iconClass}>
        {copied ? <Check className="w-4 h-4 text-accent" aria-hidden="true" /> : <Link2 className="w-4 h-4" aria-hidden="true" />}
      </button>
    </>
  );

  if (!block) {
    return (
      <div className={`flex items-center gap-1 ${className || "-ml-1.5 sm:ml-0"}`} role="group" aria-label="Share">
        {canShare && (
          <button type="button" onClick={nativeShare} aria-label="Share" title="Share" className={iconClass}>
            <Share2 className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
        {icons}
        <span className="sr-only" aria-live="polite">{copied ? "Link copied" : ""}</span>
      </div>
    );
  }

  return (
    <aside className="mt-12 rounded-2xl border border-border bg-surface p-6 text-center" aria-label="Share this article">
      <p className="font-display text-xl font-bold text-text mb-4">{prompt ?? SHARE_PROMPTS[slug] ?? DEFAULT_PROMPT}</p>
      {canShare && (
        <button
          type="button"
          onClick={nativeShare}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-semibold text-accent-foreground hover:bg-accent/90 transition-colors mb-4"
        >
          <Share2 className="w-4 h-4" aria-hidden="true" />
          Share this article
        </button>
      )}
      <div className="flex items-center justify-center gap-3">{icons}</div>
      <p className="text-sm text-accent h-5 mt-2" aria-live="polite">{copied ? "Link copied" : ""}</p>
    </aside>
  );
}
