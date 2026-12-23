"use client";

/*
 * Student chat data layer.
 *
 * mastersunion.org reads and writes these chats through its own Supabase project. This copy
 * never calls that backend: reads resolve with empty data and writes resolve without saving
 * anything. Wire these to a real backend when one exists for this app.
 */

import { useEffect, useState } from "react";

export interface ChatStudent {
  id: string;
  name: string;
  programme: string;
  last_seen?: string;
  photo_url: string | null;
}

export interface ChatMessage {
  id: string;
  conversation_id: string;
  sender: string;
  body: string;
  created_at: string;
}

/** Up to two initials from a display name, e.g. "Asha Rao" -> "AR". */
export function studentInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** Students who are online right now (live query on chat_students). */
async function fetchOnlineStudents(): Promise<ChatStudent[]> {
  // TODO(port): backend call stubbed. The live query selects id, name, programme, last_seen and photo_url
  // from chat_students where user_id is set and last_seen is within the last 60 seconds.
  return [];
}

/** Live list of online students. Refreshes on an interval. */
export function useChatNudges(intervalMs = 8000): ChatStudent[] {
  const [students, setStudents] = useState<ChatStudent[]>([]);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      fetchOnlineStudents()
        .then((rows) => {
          if (active) setStudents(rows);
        })
        .catch(() => {});
    };
    refresh();
    const timer = window.setInterval(refresh, intervalMs);
    // TODO(port): backend call stubbed. The live hook also subscribes to postgres_changes on
    // chat_students and refreshes on every change.
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [intervalMs]);

  return students;
}

/** Saves a message. The body is trimmed and capped at 2000 characters before it is sent. */
export async function sendChatMessage(_conversationId: string, _sender: string, _body: string): Promise<void> {
  // TODO(port): backend call stubbed. The live insert into chat_messages is not sent.
}

/** Messages in one conversation, oldest first. */
export async function fetchChatMessages(_conversationId: string): Promise<ChatMessage[]> {
  // TODO(port): backend call stubbed. The live query selects all chat_messages for the conversation, ordered by created_at.
  return [];
}

/** Listens for new messages in one conversation. Returns the unsubscribe function. */
export function subscribeToChatMessages(
  _conversationId: string,
  _onInsert: (message: ChatMessage) => void,
): () => void {
  // TODO(port): backend call stubbed. The live version listens for INSERT events on chat_messages filtered by conversation_id.
  return () => {};
}

/** Opens a conversation between a visitor and a student. Null means the chat could not be created. */
export async function createChatConversation(
  _studentId: string,
  _visitorName: string,
): Promise<{ id: string } | null> {
  // TODO(port): backend call stubbed. The live version inserts a chat_conversations row and returns its id.
  // Null shows the "Couldn't reach the chat" message in the surface.
  return null;
}
