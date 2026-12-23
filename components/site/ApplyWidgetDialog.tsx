"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export const creatorChallengeImage = "/assets/creator-challenge-CxxLMMPW.jpg";

const widgetLoaderUrl = "https://widgets-v2.mastersunion.org/loader.js";

type LeadMatrixInstance = {
  iframe?: HTMLIFrameElement | null;
  fit?: string | null;
  destroyed?: boolean;
  destroy: () => void;
};

type LeadMatrixWidgetApi = {
  load: (id: string, options: { target: HTMLElement; fit?: string }) => LeadMatrixInstance;
  getAll?: (id: string) => LeadMatrixInstance[];
};

function parkExistingWidget(api: LeadMatrixWidgetApi, id: string) {
  const restores: (() => void)[] = [];
  for (const instance of api.getAll?.(id) ?? []) {
    const host = instance.iframe?.parentElement;
    if (instance.destroyed || !host?.isConnected) continue;
    const fit = instance.fit ?? undefined;
    try {
      instance.destroy();
    } catch {}
    restores.push(() => {
      if (host.isConnected) api.load(id, { target: host, fit });
    });
  }
  const parked = document.getElementById(id);
  if (parked) {
    parked.id = `${id}--parked`;
    restores.unshift(() => {
      parked.id = id;
    });
  }
  return () => restores.forEach((restore) => restore());
}

function loadWidgetScript(): Promise<LeadMatrixWidgetApi | null> {
  return new Promise((resolve) => {
    const w = window as Window & { LeadMatrixWidget?: LeadMatrixWidgetApi };
    if (w.LeadMatrixWidget) return resolve(w.LeadMatrixWidget);
    const existing = document.querySelector(`script[src="${widgetLoaderUrl}"]`);
    const onLoad = () => resolve(w.LeadMatrixWidget ?? null);
    if (existing) {
      existing.addEventListener("load", onLoad, { once: true });
      existing.addEventListener("error", () => resolve(null), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = widgetLoaderUrl;
    script.async = true;
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", () => resolve(null), { once: true });
    document.head.appendChild(script);
  });
}

export function ApplyWidgetDialog({
  widgetId,
  title,
  eyebrow = "Apply",
  onClose,
}: {
  widgetId: string | null;
  title: string | null;
  eyebrow?: string;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!widgetId) return;
    let cancelled = false;
    let instance: LeadMatrixInstance | null = null;
    let restore: (() => void) | null = null;

    loadWidgetScript().then((api) => {
      if (!cancelled && api && containerRef.current) {
        restore = parkExistingWidget(api, widgetId);
        instance = api.load(widgetId, { target: containerRef.current, fit: "auto" });
      }
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelled = true;
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      try {
        instance?.destroy();
      } catch {}
      restore?.();
    };
  }, [widgetId]);

  if (!widgetId || typeof document === "undefined") return null;

  return createPortal(
    <div className="apply-dialog">
      <button
        type="button"
        aria-label="Close application form"
        onClick={onClose}
        className="apply-dialog__backdrop"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title ? `${eyebrow} — ${title}` : eyebrow}
        className="apply-dialog__panel"
      >
        <div className="apply-dialog__header">
          <div className="apply-dialog__heading">
            <p className="apply-dialog__eyebrow">
              {eyebrow}
            </p>
            {title && (
              <h3 className="apply-dialog__title">
                {title}
              </h3>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="apply-dialog__close"
          >
            <X className="apply-dialog__close-icon" />
          </button>
        </div>
        <div className="apply-dialog__body">
          <div ref={containerRef} className="apply-dialog__widget" />
        </div>
      </div>
    </div>,
    document.body,
  );
}
