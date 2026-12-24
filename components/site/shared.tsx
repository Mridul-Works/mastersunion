"use client";

import { useId, useState, type ReactNode } from "react";
import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ApplyWidgetDialog } from "@/components/site/ApplyWidgetDialog";

const disclaimerText =
  "Disclaimer: *The award of the degree/diploma is subject to applicable academic requirements and regulatory norms";

export function ProgrammeDisclaimer({ className = "" }: { className?: string }) {
  const classes = ["programme-disclaimer", className].filter(Boolean).join(" ");
  return <p className={classes}>{disclaimerText}</p>;
}

export function ImagePlaceholder({
  label,
  className,
  aspect = "4/3",
}: {
  label?: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <div
      className={"image-placeholder" + (className ? " " + className : "")}
      style={{ aspectRatio: aspect }}
    >
      {label ? (
        <span className="image-placeholder__label">{label}</span>
      ) : (
        <span className="image-placeholder__dot" />
      )}
    </div>
  );
}

const honorificPattern = /^(Dr\.?|Prof\.?|Professor|Capt\.?|Captain)\s+/i;

function getInitials(name: string): string {
  return name
    .replace(honorificPattern, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function PersonCard({
  name,
  role,
  company,
  image,
  index,
  className = "",
  action,
}: {
  name: string;
  role?: string;
  company?: string;
  image?: string;
  index?: number;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <figure className={`expert-card ${className}`} title={name}>
      <div className="expert-card__photo">
        {image ? (
          <img src={image} alt={name} loading="lazy" decoding="async" />
        ) : (
          <div className="expert-card__initials" role="img" aria-label={name}>
            {getInitials(name)}
          </div>
        )}
        {index === undefined ? null : (
          <span className="expert-card__index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <figcaption className="expert-card__body">
        <p className="expert-card__name">{name}</p>
        {role ? <p className="expert-card__role">{role}</p> : null}
        {company ? (
          <p className="expert-card__company">
            <span className="expert-card__dot" aria-hidden="true" />
            <span>{company}</span>
          </p>
        ) : null}
        {action}
      </figcaption>
    </figure>
  );
}

function DownloadGradientIcon() {
  const gradientId = `download-gradient-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const stroke = `url(#${gradientId})`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="programme-download-icon"
    >
      <defs>
        <linearGradient id={gradientId} x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--film-cyan)" }} />
          <stop offset="53%" style={{ stopColor: "var(--film-yellow)" }} />
          <stop offset="100%" style={{ stopColor: "var(--film-orange)" }} />
        </linearGradient>
      </defs>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke={stroke} />
      <polyline points="7 10 12 15 17 10" stroke={stroke} />
      <line x1="12" x2="12" y1="15" y2="3" stroke={stroke} />
    </svg>
  );
}

export function TrackedLink({
  href,
  children,
  className,
  text = false,
  dark = false,
  disabled = false,
  format = "PDF",
  onClick,
  type = "button",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  text?: boolean;
  dark?: boolean;
  disabled?: boolean;
  format?: string | null;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}) {
  // TODO(port): the source opens PDFs that have a page manifest in a flipbook
  // (ProspectusFlipbook, lazy chunk) instead of a new tab. Not ported yet, so every
  // href opens in a new tab.
  const classes = cn(
    "programme-download-button",
    text && "programme-download-button--text",
    dark && "programme-download-button--dark",
    className,
  );
  const content = (
    <>
      {dark ? <DownloadGradientIcon /> : <Download aria-hidden="true" />}
      <span>{children}</span>
      {format ? (
        <span className="programme-download-format" aria-hidden="true">
          {format}
        </span>
      ) : null}
    </>
  );

  if (disabled) {
    return (
      <Button type="button" variant="outline" disabled className={classes}>
        {content}
      </Button>
    );
  }
  if (onClick || type === "submit") {
    return (
      <Button type={type} variant="outline" className={classes} onClick={onClick}>
        {content}
      </Button>
    );
  }
  if (href) {
    return (
      <Button asChild variant="outline" className={classes}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      </Button>
    );
  }
  return null;
}

export function WidgetFrame({
  widgetId,
  title,
  children,
  className,
  text = false,
  dark = false,
  onOpen,
}: {
  widgetId: string;
  title?: string;
  children?: ReactNode;
  className?: string;
  text?: boolean;
  dark?: boolean;
  /** Called when the widget dialog opens (lead tracking). */
  onOpen?: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          onOpen?.();
          setOpen(true);
        }}
        className={cn(
          "programme-download-button",
          text && "programme-download-button--text",
          dark && "programme-download-button--dark",
          className,
        )}
      >
        {dark ? <DownloadGradientIcon /> : <Download aria-hidden="true" />}
        <span>{children}</span>
        <span className="programme-download-format" aria-hidden="true">
          PDF
        </span>
      </Button>
      <ApplyWidgetDialog
        widgetId={open ? widgetId : null}
        title={title ?? (typeof children === "string" ? children : "Download")}
        eyebrow="Download"
        onClose={() => setOpen(false)}
      />
    </>
  );
}
