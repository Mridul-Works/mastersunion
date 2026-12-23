"use client";

import { MessageCircle } from "lucide-react";
import { useChatNudges } from "@/lib/student-chat";
import { requestStudentChatOpen } from "@/lib/quick-links";
import { cn } from "@/lib/utils";

export function ChatNavButton({ className }: { className?: string }) {
  const nudges = useChatNudges();

  if (nudges.length === 0) return null;

  return (
    <button
      type="button"
      onClick={() => requestStudentChatOpen()}
      aria-label={`Chat with our students: ${nudges.length} online`}
      className={cn("chat-nav-pill", className)}
    >
      <span aria-hidden className="chat-nav-pill-icon">
        <MessageCircle className="chat-launcher__icon" strokeWidth={2.2} />
      </span>
      <span className="chat-nav-pill-label">Student chat</span>
      <span className="chat-nav-pill-count">
        <span aria-hidden className="chat-nav-pill-dot" />
        {nudges.length} live
      </span>
    </button>
  );
}
