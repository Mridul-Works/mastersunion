"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Bot, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const quickPrompts = [
  `Tell me a student success story`,
  `Did you know — hit me with a fun stat`,
  `Break down the fees & scholarships`,
  `What does a typical week look like?`,
  `Which companies recruit here?`,
  `How do I strengthen my application?`,
];

const alumStories = [
  `Meet Aarav — walked in from a Tier-3 town, zero coding background. Two years later he's shipping ML infra at a YC-backed fintech in SF. His secret? He built 14 side projects during the programme. His words: 'Masters' Union didn't teach me to pass exams. It taught me to ship.'`,
  `Riya joined straight out of college with a ₹0 startup idea. She used the Founder's Office elective to pitch to a visiting VC in week 6. By graduation she had ₹1.2Cr in pre-seed and 3 co-founders from her cohort. The cohort IS the network.`,
  `Kabir was a chartered accountant chasing 'safer' options. He took the Quant Finance track, cracked a role at a Singapore hedge fund, and 3x'd his previous CTC in his first year. He calls the switch 'the least risky bet of my life.'`,
];

const sageFacts = [
  `Did you know? 92% of the last graduating cohort had an offer in hand before their final semester ended.`,
  `Fun stat: The average student here interacts with 40+ working practitioners as faculty — CXOs, founders, investors — not career academics.`,
  `Wild but true: Student-founded ventures from campus have collectively raised over ₹200Cr in the last 24 months.`,
  `Did you know? The median compensation jump for career-switchers is 2.4x. For engineers moving into product/finance roles, it's often higher.`,
];

type ChatKind = "text" | "story" | "stat" | "fact";

type ChatMessage = {
  role: "sage" | "user";
  kind?: ChatKind;
  text: string;
};

const bubbleClasses: Record<ChatKind, string> = {
  story: `program-chat__bubble--story`,
  stat: `program-chat__bubble--stat`,
  fact: `program-chat__bubble--fact`,
  text: `program-chat__bubble--text`,
};

const kindLabels: Record<ChatKind, string | null> = {
  story: `🎓 Alum Story`,
  stat: `📈 By the numbers`,
  fact: `💡 Did you know`,
  text: null,
};

// Client-only flag: false during SSR and hydration, true after mount.
const subscribeNoop = () => () => {};

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function ProgramChatDialog({
  program,
  onOpenChange,
}: {
  program: string | null;
  onOpenChange: (open: boolean) => void;
}) {
  const isOpen = program !== null;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState(``);
  const [isTyping, setIsTyping] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const body = document.body;
    if (isOpen && window.matchMedia(`(min-width: 1024px)`).matches) {
      body.style.transition = `padding-right 300ms ease`;
      body.style.paddingRight = `440px`;
    } else {
      body.style.paddingRight = ``;
    }
    return () => {
      body.style.paddingRight = ``;
    };
  }, [isOpen]);

  useEffect(() => {
    if (typeof document === "undefined" || !isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === `Escape`) {
        event.preventDefault();
        onOpenChange(false);
      }
    };
    document.addEventListener(`keydown`, onKeyDown);
    return () => document.removeEventListener(`keydown`, onKeyDown);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (isOpen && program) {
      // Resets the chat each time the dialog opens for a programme (random fact is picked here).
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional reset on open, not a derived value
      setMessages([
        {
          role: `sage`,
          kind: `text`,
          text: `Hey! I'm S.A.G.E ✨ Think of me as your slightly over-caffeinated guide to ${program}. I've got receipts — student stories, hiring data, curriculum secrets. What do you want to unlock first?`,
        },
        { role: `sage`, kind: `fact`, text: pickRandom(sageFacts) },
      ]);
      setInput(``);
      setIsTyping(false);
    }
  }, [isOpen, program]);

  useEffect(() => {
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight, behavior: `smooth` });
  }, [messages, isTyping]);

  if (program === null) return null;
  const name = program;

  const sendMessage = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setMessages((previous) => [...previous, { role: `user`, text }]);
    setInput(``);
    setIsTyping(true);
    setTimeout(() => {
      const lower = text.toLowerCase();
      const replies: ChatMessage[] = [];
      if (lower.includes(`stor`) || lower.includes(`alum`) || lower.includes(`student`)) {
        replies.push({ role: `sage`, kind: `story`, text: pickRandom(alumStories) });
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `Want another one — maybe from ${name} specifically? Or should I show you what the placement report actually looks like?`,
        });
      } else if (lower.includes(`did you know`) || lower.includes(`stat`) || lower.includes(`fun`)) {
        replies.push({ role: `sage`, kind: `fact`, text: pickRandom(sageFacts) });
        replies.push({ role: `sage`, kind: `fact`, text: pickRandom(sageFacts) });
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `Told you it was fun. Want the outcome data by role? Or by company?`,
        });
      } else if (lower.includes(`fee`) || lower.includes(`cost`) || lower.includes(`scholar`)) {
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `Real talk on ${name}: think of tuition as a bet on your next 10 years. Merit + need-based scholarships cover up to 40% for qualifying applicants, and we run an income-share style deferral for a slice of every cohort. The ROI benchmark: most graduates recover the full programme cost inside 18 months post-placement.`,
        });
        replies.push({
          role: `sage`,
          kind: `stat`,
          text: `Median payback period across the last 3 cohorts: 14 months. Fastest recorded: 6 months (a founder who raised pre-seed before graduating).`,
        });
      } else if (
        lower.includes(`elig`) ||
        lower.includes(`apply`) ||
        lower.includes(`appli`) ||
        lower.includes(`strong`)
      ) {
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `For ${name}: recognised bachelor's (or final year), a valid aptitude score, and — honestly — a portfolio of proof-of-work. Side projects, cohorts you built, revenue you made, code you shipped. Grades matter less than momentum.`,
        });
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `Pro tip from admissions: candidates who submit a 2-min Loom talking about a problem they can't stop thinking about get short-listed 3x more often.`,
        });
      } else if (
        lower.includes(`plac`) ||
        lower.includes(`recruit`) ||
        lower.includes(`comp`) ||
        lower.includes(`salar`) ||
        lower.includes(`job`)
      ) {
        replies.push({
          role: `sage`,
          kind: `stat`,
          text: `150+ recruiters last year. Median CTC in the top quartile crossed ₹42 LPA. Top offer: ₹1.1Cr. And ~18% chose entrepreneurship over placements.`,
        });
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `Names on the list: Goldman Sachs, McKinsey, Bain, Flipkart, Zomato, Razorpay, Meesho, Cred, plus a growing pipeline of YC and Sequoia-backed startups hiring founding team members.`,
        });
      } else if (
        lower.includes(`week`) ||
        lower.includes(`day`) ||
        lower.includes(`life`) ||
        lower.includes(`schedule`) ||
        lower.includes(`curric`)
      ) {
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `A week in ${name}: Mon–Wed you're in intense practitioner-led modules (think an ex-Meta PM breaking down 0-to-1). Thu is Founder's Studio — you ship. Fri is 'Real World Day' — live pitches, investor AMAs, or client sprints. Weekends? Cohort chaos. Hackathons, dinners, sometimes both.`,
        });
        replies.push({
          role: `sage`,
          kind: `fact`,
          text: `Fun fact: the average student here logs 60+ hours a week — because it stops feeling like work by month 2.`,
        });
      } else {
        replies.push({
          role: `sage`,
          kind: `text`,
          text: `Great question on ${name}. Here's the honest answer: the programme is designed so you leave with three things — proof-of-work, a network of practitioners, and an offer. Everything else (fees, curriculum, hostel life) is engineered around those three outcomes.`,
        });
        replies.push({ role: `sage`, kind: `fact`, text: pickRandom(sageFacts) });
      }
      setMessages((previous) => [...previous, ...replies]);
      setIsTyping(false);
    }, 900);
  };

  return mounted
    ? createPortal(
        <aside className="program-chat animate-slide-in-right">
          <header className="program-chat__header">
            <div className="program-chat__identity">
              <div className="program-chat__avatar">
                <Bot className="program-chat__avatar-icon" />
              </div>
              <div className="program-chat__title-block">
                <div className="program-chat__title-row">
                  <span className="program-chat__name">S.A.G.E</span>
                  <span className="program-chat__badge">
                    AI
                  </span>
                  <span className="program-chat__status">
                    <span className="program-chat__status-dot" />
                    online
                  </span>
                </div>
                <p className="program-chat__topic">
                  {`Talking about · `}
                  {name}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="program-chat__close"
              aria-label="Close chat"
            >
              <X className="program-chat__close-icon" />
              <span className="program-chat__close-label">Close</span>
            </button>
          </header>
          <div ref={messagesRef} className="program-chat__thread">
            {messages.map((message, index) => {
              const kind = message.kind ?? `text`;
              const label = message.role === `sage` ? kindLabels[kind] : null;
              return (
                <div
                  key={index}
                  className={cn(
                    `program-chat__message animate-fade-in`,
                    message.role === `user` ? `program-chat__message--user` : `program-chat__message--sage`,
                  )}
                >
                  <div
                    className={cn(
                      `program-chat__bubble`,
                      message.role === `user` ? `program-chat__bubble--user` : bubbleClasses[kind],
                    )}
                  >
                    {label && (
                      <div className="program-chat__kind-label">
                        {label}
                      </div>
                    )}
                    {message.text}
                  </div>
                </div>
              );
            })}
            {isTyping && (
              <div className="program-chat__typing-row">
                <div className="program-chat__typing">
                  <span className="program-chat__typing-dot program-chat__typing-dot--early" />
                  <span className="program-chat__typing-dot program-chat__typing-dot--middle" />
                  <span className="program-chat__typing-dot" />
                  <span className="program-chat__typing-text">S.A.G.E is digging through the data…</span>
                </div>
              </div>
            )}
            {!isTyping && (
              <div className="program-chat__prompts">
                <p className="program-chat__prompts-heading">
                  Quick prompts
                </p>
                <div className="program-chat__prompt-list">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="program-chat__prompt"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
            className="program-chat__form"
          >
            <div className="program-chat__input-row">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === `Enter` && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage(input);
                  }
                }}
                placeholder={`Ask about ${name}…`}
                rows={2}
                className="program-chat__input"
              />
              <Button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="program-chat__send-button"
              >
                <ArrowRight className="program-chat__send-icon" />
              </Button>
            </div>
            <p className="program-chat__disclaimer">
              S.A.G.E may make mistakes · Verify with admissions
            </p>
          </form>
        </aside>,
        document.body,
      )
    : null;
}
