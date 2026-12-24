"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MessageCircle, SendHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackCta, whatsappLink } from "@/lib/leads";
import { usePersona } from "@/lib/persona";
import {
  type ChatMessage,
  type ChatStudent,
  createChatConversation,
  fetchChatMessages,
  sendChatMessage,
  studentInitials,
  subscribeToChatMessages,
  useChatNudges,
} from "@/lib/student-chat";

/* Same literal as STUDENT_CHAT_OPEN_EVENT in @/lib/quick-links. */
const STUDENT_CHAT_OPEN_EVENT = "masters-union:student-chat-open";

/* localStorage key for the visitor's name and open conversations. */
const STORAGE_KEY = "mu-student-chat-visitor";

type ChatStudentRef = Pick<ChatStudent, "id" | "name" | "programme" | "photo_url">;

interface ChatThread {
  conversationId: string;
  student: ChatStudentRef;
  unread: number;
  lastBody?: string;
}

interface ChatStore {
  visitorName: string;
  threads: Record<string, ChatThread>;
  activeId?: string;
}

interface StoredChat {
  visitorName?: string;
  threads?: Record<string, ChatThread>;
  activeId?: string;
  conversationId?: string;
  student?: ChatStudentRef;
}

function readStore(): ChatStore | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const stored = JSON.parse(raw) as StoredChat | null;
    if (!stored?.visitorName) return null;
    if (stored.threads) return { visitorName: stored.visitorName, threads: stored.threads, activeId: stored.activeId };
    // Older saved format: a single conversation instead of a map of threads.
    const threads: Record<string, ChatThread> = {};
    if (stored.conversationId && stored.student?.id) {
      threads[stored.student.id] = { conversationId: stored.conversationId, student: stored.student, unread: 0 };
    }
    return { visitorName: stored.visitorName, threads };
  } catch {
    return null;
  }
}

function StudentAvatar({
  name,
  size = "student-chat-avatar--lg",
  photo,
}: {
  name: string;
  size?: string;
  photo?: string | null;
}) {
  return (
    <span className={`student-chat-avatar ${size}`}>
      {photo ? (
        <img loading="lazy" decoding="async" src={photo} alt="" className="student-chat-avatar__photo" />
      ) : (
        studentInitials(name)
      )}
      <span className="student-chat-avatar__live" aria-label="Live" />
    </span>
  );
}

function ChatConversationThread({
  conversationId,
  me,
  placeholder = "Type a message…",
  className,
}: {
  conversationId: string;
  me: string;
  placeholder?: string;
  className?: string;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [sending, setSending] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- resets the thread and starts a fetch when the conversation changes
    setLoading(true);
    setError(null);
    setMessages([]);
    fetchChatMessages(conversationId)
      .then((rows) => {
        if (active) {
          setMessages(rows);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError("Couldn't load messages.");
          setMessages([]);
          setLoading(false);
        }
      });
    const unsubscribe = subscribeToChatMessages(conversationId, (message) => {
      setMessages((prev) => (prev.some((item) => item.id === message.id) ? prev : [...prev, message]));
    });
    inputRef.current?.focus();
    return () => {
      active = false;
      unsubscribe();
    };
  }, [conversationId]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length]);

  const sendDraft = async () => {
    const text = draft.trim();
    if (text && !sending) {
      setDraft("");
      setSending(true);
      setError(null);
      try {
        await sendChatMessage(conversationId, me, text);
      } catch {
        setDraft(text);
        setError("Message not sent. Try again.");
      } finally {
        setSending(false);
      }
      inputRef.current?.focus();
    }
  };

  return (
    <div className={cn("student-chat__thread", className)}>
      <div
        ref={scrollRef}
        className="chat-thread-scroll student-chat__thread-scroll"
        data-lenis-prevent
      >
        {loading ? <p className="student-chat__status">Loading…</p> : null}
        {!loading && messages.length === 0 ? (
          <p className="student-chat__thread-empty">No messages yet. Say hello.</p>
        ) : null}
        {messages.map((message) => {
          const mine = message.sender === me;
          return (
            <div key={message.id} className={cn("student-chat__message", mine ? "student-chat__message--mine" : "student-chat__message--theirs")}>
              <p
                className={cn(
                  "chat-bubble student-chat__bubble",
                  mine
                    ? "chat-bubble-mine student-chat__bubble--mine"
                    : "chat-bubble-theirs student-chat__bubble--theirs",
                )}
              >
                {message.body}
              </p>
              <time
                dateTime={message.created_at}
                className="chat-message-time student-chat__message-time"
              >
                {new Date(message.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </time>
            </div>
          );
        })}
      </div>
      {error ? <p className="student-chat__thread-error">{error}</p> : null}
      <form
        className="chat-composer student-chat__composer"
        onSubmit={(event) => {
          event.preventDefault();
          void sendDraft();
        }}
      >
        <textarea
          ref={inputRef}
          value={draft}
          rows={1}
          maxLength={2000}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void sendDraft();
            }
          }}
          placeholder={placeholder}
          className="chat-input student-chat__input"
        />
        <Button
          type="submit"
          disabled={!draft.trim() || sending}
          aria-label="Send"
          className="chat-send student-chat__send"
        >
          <SendHorizontal className="student-chat__icon" />
        </Button>
      </form>
    </div>
  );
}

export function StudentChatSurface() {
  const pathname = usePathname();
  const isHidden = pathname.startsWith("/student-chat") || pathname.startsWith("/chatdashboard") || pathname.startsWith("/admin/");
  const [open, setOpen] = useState(false);
  const nudges = useChatNudges();
  const { stage } = usePersona();
  const [chatUnavailable, setChatUnavailable] = useState(false);
  const [store, setStore] = useState<ChatStore | null>(null);
  const [visitorNameDraft, setVisitorNameDraft] = useState("");
  const [starting, setStarting] = useState(false);
  const [replyNotice, setReplyNotice] = useState<{ studentId: string; body: string } | null>(null);
  const [nudgeStudent, setNudgeStudent] = useState<ChatStudent | null>(null);
  const [pendingStudent, setPendingStudent] = useState<ChatStudent | null>(null);
  const seenNudgeIds = useRef(new Set<string>());
  const [visible, setVisible] = useState(true);
  const openRef = useRef(open);
  const activeStudentRef = useRef<string | undefined>(undefined);

  const updateStore = (update: (prev: ChatStore | null) => ChatStore | null) => {
    setStore((prev) => {
      const next = update(prev);
      try {
        if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        else localStorage.removeItem(STORAGE_KEY);
      } catch {}
      return next;
    });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrates the chat store from localStorage after mount
    setStore(readStore());
  }, []);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setStore(readStore());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const activeThread = store?.activeId ? store.threads[store.activeId] : undefined;
  const activeStudentId = open ? activeThread?.student.id : undefined;

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    activeStudentRef.current = activeStudentId;
  }, [activeStudentId]);

  useEffect(() => {
    if (isHidden) return;
    if (nudgeStudent && !nudges.some((student) => student.id === nudgeStudent.id)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- keeps the shown nudge in sync with the live nudge list
      setNudgeStudent(nudges[0] ?? null);
      return;
    }
    const fresh = nudges.find((student) => !seenNudgeIds.current.has(student.id));
    if (visible && !open && fresh) {
      nudges.forEach((student) => seenNudgeIds.current.add(student.id));
      setNudgeStudent(fresh);
    }
  }, [nudges, open, isHidden, nudgeStudent, visible]);

  const threadKey = store
    ? Object.values(store.threads)
        .map((thread) => thread.conversationId)
        .sort()
        .join(",")
    : "";

  useEffect(() => {
    if (!threadKey || isHidden) return;
    const studentByConversation = new Map(
      Object.values(store?.threads ?? {}).map((thread): [string, string] => [thread.conversationId, thread.student.id]),
    );
    const unsubscribers = [...studentByConversation.keys()].map((conversationId) =>
      subscribeToChatMessages(conversationId, (message) => {
        if (message.sender !== "student") return;
        const studentId = studentByConversation.get(conversationId);
        if (studentId && !(openRef.current && activeStudentRef.current === studentId)) {
          if (!openRef.current) {
            updateStore((prev) => {
              const thread = prev?.threads[studentId];
              return !prev || !thread
                ? prev
                : {
                    ...prev,
                    activeId: studentId,
                    threads: { ...prev.threads, [studentId]: { ...thread, unread: 0, lastBody: message.body } },
                  };
            });
            setNudgeStudent(null);
            setReplyNotice(null);
            setOpen(true);
            return;
          }
          updateStore((prev) => {
            const thread = prev?.threads[studentId];
            return !prev || !thread
              ? prev
              : {
                  ...prev,
                  threads: {
                    ...prev.threads,
                    [studentId]: { ...thread, unread: thread.unread + 1, lastBody: message.body },
                  },
                };
          });
          setReplyNotice({ studentId, body: message.body });
        }
      }),
    );
    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [threadKey, isHidden]);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setNudgeStudent(null);
    };
    window.addEventListener(STUDENT_CHAT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(STUDENT_CHAT_OPEN_EVENT, onOpen);
  }, []);

  const openThread = (studentId: string) => {
    setReplyNotice((notice) => (notice?.studentId === studentId ? null : notice));
    updateStore((prev) => {
      const thread = prev?.threads[studentId];
      return !prev || !thread
        ? prev
        : { ...prev, activeId: studentId, threads: { ...prev.threads, [studentId]: { ...thread, unread: 0 } } };
    });
    setOpen(true);
  };

  const startConversation = async (student: ChatStudent, visitorName = store?.visitorName) => {
    if (!visitorName) return;
    setPendingStudent(null);
    if (store?.threads[student.id]) {
      openThread(student.id);
      return;
    }
    setChatUnavailable(false);
    setStarting(true);
    const conversation = await createChatConversation(student.id, visitorName);
    setStarting(false);
    if (!conversation) {
      setChatUnavailable(true);
      return;
    }
    const studentRef: ChatStudentRef = {
      id: student.id,
      name: student.name,
      programme: student.programme,
      photo_url: student.photo_url,
    };
    updateStore((prev) => ({
      visitorName,
      activeId: student.id,
      threads: {
        ...(prev?.threads ?? {}),
        [student.id]: { conversationId: conversation.id, student: studentRef, unread: 0 },
      },
    }));
  };

  const chooseNudgeStudent = (student: ChatStudent) => {
    setPendingStudent(student);
    setOpen(true);
    setNudgeStudent(null);
    if (store?.visitorName) void startConversation(student);
  };

  if (isHidden) return null;

  const threads = Object.values(store?.threads ?? {});
  const onlineIds = new Set(nudges.map((student) => student.id));
  const threadOnline = activeThread ? onlineIds.has(activeThread.student.id) : false;
  const noticeThread = replyNotice ? store?.threads[replyNotice.studentId] : undefined;
  const totalUnread = threads.reduce((sum, thread) => sum + thread.unread, 0);

  return (
    <div className="student-chat-surface student-chat__root">
      {nudgeStudent && !open && nudges.length > 1 ? (
        <aside
          className="chat-invitation student-chat__invite"
          aria-label="Students online invitation"
        >
          <div className="student-chat__invite-header">
            <div className="student-chat__invite-body">
              <p className="student-chat__kicker">
                <span className="student-chat__live-dot" />
                {nudges.length}
                {` students online`}
              </p>
              <p className="student-chat__invite-title">Who would you like to talk to?</p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Dismiss student invitation"
              onClick={() => setNudgeStudent(null)}
            >
              <X />
            </Button>
          </div>
          <p className="student-chat__invite-intro">
            Hi there! These are real students, not AI. Pick someone to ask about classes, projects, placements or life
            at Masters’ Union.
          </p>
          <ul className="student-chat__invite-list" data-lenis-prevent>
            {nudges.map((student) => (
              <li key={student.id}>
                <button
                  type="button"
                  onClick={() => chooseNudgeStudent(student)}
                  className="student-chat__student-option"
                >
                  <StudentAvatar name={student.name} photo={student.photo_url} size="student-chat-avatar--md" />
                  <span className="student-chat__option-text">
                    <span className="student-chat__option-name">{student.name}</span>
                    <span className="student-chat__option-programme">{student.programme}</span>
                  </span>
                  <ArrowUpRight className="student-chat__arrow" />
                </button>
              </li>
            ))}
          </ul>
        </aside>
      ) : nudgeStudent && !open ? (
        <aside
          className="chat-invitation student-chat__invite"
          aria-label="Student online invitation"
        >
          <div className="student-chat__invite-header">
            <StudentAvatar name={nudgeStudent.name} photo={nudgeStudent.photo_url} size="student-chat-avatar--xl" />
            <div className="student-chat__invite-body">
              <p className="student-chat__kicker">
                <span className="student-chat__live-dot" />
                Just came online
              </p>
              <p className="student-chat__invite-name">{nudgeStudent.name}</p>
              <p className="student-chat__invite-programme">{nudgeStudent.programme}</p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Dismiss student invitation"
              onClick={() => setNudgeStudent(null)}
            >
              <X />
            </Button>
          </div>
          <p className="student-chat__invite-prompt">
            {`Hi there! `}
            {nudgeStudent.name}
            {` just came online. A real student, not AI, happy to talk about classes, projects, placements or anything about life at Masters’ Union. Ask away.`}
          </p>
          <Button
            className="chat-invitation-button student-chat__invite-action"
            variant="outline"
            onClick={() => chooseNudgeStudent(nudgeStudent)}
          >
            {`Chat with `}
            {nudgeStudent.name}
            {` `}
            <ArrowUpRight className="student-chat__arrow" />
          </Button>
        </aside>
      ) : null}
      {open ? (
        <section
          role="dialog"
          aria-label="Chat with our students"
          className="chat-panel student-chat__panel"
        >
          <header className="chat-panel-header student-chat__header">
            {activeThread ? (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Back to students"
                onClick={() => updateStore((prev) => prev && { ...prev, activeId: undefined })}
                className="student-chat__back-button"
              >
                <ArrowLeft className="student-chat__icon" />
                {totalUnread > 0 ? (
                  <span className="student-chat__back-badge">
                    {totalUnread}
                  </span>
                ) : null}
              </Button>
            ) : null}
            {activeThread ? (
              <StudentAvatar name={activeThread.student.name} photo={activeThread.student.photo_url} size="student-chat-avatar--sm" />
            ) : (
              <span className="student-chat__header-icon">
                <MessageCircle className="student-chat__icon--large" />
              </span>
            )}
            <div className="student-chat__header-text">
              <p className="student-chat__header-title">
                {activeThread ? activeThread.student.name : `Chat with our students`}
              </p>
              <p className="student-chat__header-subtitle">
                {activeThread
                  ? `${activeThread.student.programme} · ${threadOnline ? `Live now` : `Away. They'll see your message later`}`
                  : `${nudges.length} student${nudges.length === 1 ? `` : `s`} live now`}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="student-chat__close-button"
            >
              <X className="student-chat__icon" />
            </Button>
          </header>
          {replyNotice && noticeThread ? (
            <div
              role="status"
              aria-live="polite"
              className="chat-reply-notice student-chat__notice"
            >
              <StudentAvatar name={noticeThread.student.name} photo={noticeThread.student.photo_url} size="student-chat-avatar--xs" />
              <button
                type="button"
                onClick={() => openThread(replyNotice.studentId)}
                className="student-chat__notice-button"
              >
                <span className="student-chat__notice-kicker">
                  {`New message · `}
                  {noticeThread.student.name}
                </span>
                <span className="student-chat__notice-body">{replyNotice.body}</span>
              </button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Dismiss new message"
                onClick={() => setReplyNotice(null)}
              >
                <X />
              </Button>
            </div>
          ) : null}
          {store?.visitorName ? (
            activeThread ? (
              <ChatConversationThread
                key={activeThread.conversationId}
                conversationId={activeThread.conversationId}
                me="visitor"
                placeholder={`Message ${activeThread.student.name}…`}
              />
            ) : (
              <div className="student-chat__list" data-lenis-prevent>
                {chatUnavailable ? (
                  <div className="student-chat__list-error-wrap">
                    <p className="student-chat__list-error">{`Couldn't reach the chat. Try again shortly.`}</p>
                    <a
                    href={whatsappLink("chat-offline", stage)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackCta("chat-error-whatsapp")}
                    className="student-chat__empty-cta"
                  >
                    Message admissions on WhatsApp
                  </a>
                  </div>
                ) : null}
                {threads.length > 0 ? (
                  <>
                    <p className="student-chat__section-label">
                      Your conversations
                    </p>
                    <ul className="student-chat__thread-list">
                      {threads.map((thread) => (
                        <li key={thread.conversationId}>
                          <Button
                            onClick={() => openThread(thread.student.id)}
                            variant="ghost"
                            className="student-chat__row-button"
                          >
                            <StudentAvatar name={thread.student.name} photo={thread.student.photo_url} size="student-chat-avatar--sm" />
                            <span className="student-chat__row-text">
                              <span className="student-chat__row-name">{thread.student.name}</span>
                              <span className="student-chat__row-preview">
                                {thread.lastBody ??
                                  `${thread.student.programme} · ${onlineIds.has(thread.student.id) ? `Live` : `Away`}`}
                              </span>
                            </span>
                            {thread.unread > 0 ? (
                              <span className="student-chat__thread-badge">
                                {thread.unread}
                              </span>
                            ) : (
                              <span className="student-chat__thread-open">Open</span>
                            )}
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <p className="student-chat__disclaimer">
                  Real students, not AI. Every reply comes from a person.
                </p>
                {nudges.filter((student) => !store.threads[student.id]).length === 0 && threads.length === 0 ? (
                  <div className="student-chat__empty">
                    <p className="student-chat__empty-title">No students are live right now.</p>
                    <p className="student-chat__empty-hint">Check back soon. This list updates automatically.</p>
                    <a
                      href={whatsappLink("chat-offline", stage)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackCta("chat-offline-whatsapp")}
                      className="student-chat__empty-cta"
                    >
                      Message admissions on WhatsApp
                    </a>
                  </div>
                ) : (
                  <ul className="student-chat__start-list">
                    {nudges
                      .filter((student) => !store.threads[student.id])
                      .map((student) => (
                        <li key={student.id}>
                          <Button
                            disabled={starting}
                            onClick={() => void startConversation(student)}
                            variant="ghost"
                            className="student-chat__start-button"
                          >
                            <StudentAvatar name={student.name} photo={student.photo_url} size="student-chat-avatar--sm" />
                            <span className="student-chat__row-text">
                              <span className="student-chat__row-name">{student.name}</span>
                              <span className="student-chat__row-preview">{student.programme}</span>
                            </span>
                            <span className="student-chat__start-label">Chat</span>
                          </Button>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            )
          ) : (
            <form
              className="student-chat__name-form"
              onSubmit={(event) => {
                event.preventDefault();
                const name = visitorNameDraft.trim();
                if (name) {
                  const visitorName = name.slice(0, 60);
                  updateStore((prev) => ({ visitorName, threads: prev?.threads ?? {} }));
                  if (pendingStudent && onlineIds.has(pendingStudent.id)) void startConversation(pendingStudent, visitorName);
                }
              }}
            >
              <p className="student-chat__name-title">Ask a current student anything.</p>
              <p className="student-chat__form-hint">
                Classes, projects, campus life: answered by real students, not AI.
              </p>
              <input
                autoFocus
                value={visitorNameDraft}
                maxLength={60}
                onChange={(event) => setVisitorNameDraft(event.target.value)}
                placeholder="Your first name"
                className="student-chat__name-input"
              />
              {chatUnavailable ? (
                <div>
                  <p className="student-chat__form-error">{`Couldn't reach the chat. Try again shortly.`}</p>
                  <a
                    href={whatsappLink("chat-offline", stage)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackCta("chat-error-whatsapp")}
                    className="student-chat__empty-cta"
                  >
                    Message admissions on WhatsApp
                  </a>
                </div>
              ) : null}
              <Button
                disabled={!visitorNameDraft.trim() || starting}
                className="chat-gradient-button student-chat__continue-button"
                variant="outline"
              >
                Continue
              </Button>
            </form>
          )}
        </section>
      ) : null}
    </div>
  );
}
