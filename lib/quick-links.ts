export const SAGE_OPEN_EVENT = "masters-union:sage-open";
export const STUDENT_CHAT_OPEN_EVENT = "masters-union:student-chat-open";
export const WHATSAPP_URL = "https://wa.me/919355610239";

export type QuickLinksOpenReason = "button-click" | "route-change" | "page-open";

const CHATBOT_BASE_URL = "https://tarun.chatbotbuilder.net";

type ChatbotWindow = Window & {
  ChatbotBuilder?: { open?: () => void; close?: () => void };
  cbbSettings?: { base_url: string; app_id: string; app_type: string };
};

let chatbotScriptPromise: Promise<void> | null = null;

export function requestSageOpen(detail: unknown): void {
  window.dispatchEvent(new CustomEvent(SAGE_OPEN_EVENT, { detail }));
}

export function requestStudentChatOpen(): void {
  window.dispatchEvent(new CustomEvent(STUDENT_CHAT_OPEN_EVENT));
}

export function isHomePath(pathname: string): boolean {
  return pathname.replace(/\/+$/, "") === "";
}

export function isAiSummitPath(pathname: string): boolean {
  return ["/ai-summit", "/ai-summit-form", "/ai-summit-award-form"].includes(pathname.replace(/\/$/, ""));
}

// Returns the next open state for the quick-links fan: opens only on a button click while closed.
export function isSuppressedButtonClick(open: boolean, reason: QuickLinksOpenReason): boolean {
  return reason === "button-click" && !open;
}

function ensureChatbotScript(win: ChatbotWindow): Promise<void> {
  if (win.ChatbotBuilder?.open) return Promise.resolve();
  if (!chatbotScriptPromise) {
    win.cbbSettings = { base_url: CHATBOT_BASE_URL, app_id: "tarun-67", app_type: "chat" };
    chatbotScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${CHATBOT_BASE_URL}/embed.js`;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        chatbotScriptPromise = null;
        reject(new Error("assistant unavailable"));
      };
      document.head.appendChild(script);
    });
  }
  return chatbotScriptPromise;
}

// Adds the floating close button that sits on top of the vendor chat widget.
function attachAssistantCloseButton(win: ChatbotWindow): void {
  const getContainer = () => document.querySelector<HTMLElement>(".cbb-livebot-root .cbb__chat_container");
  const isVisible = () => !!getContainer()?.classList.contains("cbb__chat_container--visible");

  document.querySelector(".quick-assistant-close")?.remove();
  const button = document.createElement("button");
  button.type = "button";
  button.className = "quick-assistant-close";
  button.setAttribute("aria-label", "Close AI assistant");
  button.style.cssText =
    "position:fixed;z-index:2147483647;width:36px;height:36px;display:grid;place-items:center;border-radius:9999px;color:#fff;background:rgba(20,20,20,.92);border:1px solid rgba(255,255,255,.25);box-shadow:0 6px 20px rgba(0,0,0,.45);cursor:pointer;padding:0;";
  button.innerHTML =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  const position = () => {
    const rect = getContainer()?.getBoundingClientRect();
    if (rect && rect.width) {
      button.style.top = `${rect.top < 30 ? rect.top + 10 : rect.top - 18}px`;
      button.style.left = `${Math.min(window.innerWidth - 46, rect.right - 22)}px`;
    }
  };

  const teardown = () => {
    button.remove();
    observer.disconnect();
    window.removeEventListener("resize", position);
    document.removeEventListener("keydown", onKeyDown);
  };

  const close = () => {
    try {
      win.ChatbotBuilder?.close?.();
    } catch {}
    getContainer()?.classList.remove("cbb__chat_container--visible");
    teardown();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") close();
  };

  const observer = new MutationObserver(() => {
    if (isVisible()) position();
    else teardown();
  });
  const root = document.querySelector(".cbb-livebot-root");
  if (root) observer.observe(root, { attributes: true, subtree: true, attributeFilter: ["class", "style"] });

  button.addEventListener("click", close);
  window.addEventListener("resize", position);
  document.addEventListener("keydown", onKeyDown);
  document.documentElement.appendChild(button);
  position();
  requestAnimationFrame(position);
  setTimeout(position, 400);
}

// Loads the vendor chat widget and opens it. Falls back to the in-site student chat if it never loads.
// The widget is a third-party embed served from its own domain, not our backend.
export async function loadQuickLinksExtras(): Promise<void> {
  const win = window as ChatbotWindow;
  try {
    await ensureChatbotScript(win);
    for (let attempt = 0; attempt < 40; attempt++) {
      let opened = false;
      try {
        win.ChatbotBuilder?.open?.();
        opened = true;
      } catch {}
      if (opened) {
        try {
          attachAssistantCloseButton(win);
        } catch {}
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
  } catch {}
  requestStudentChatOpen();
}
