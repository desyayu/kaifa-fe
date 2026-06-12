'use client';

import { useEffect, useRef, useState } from 'react';

interface LearningChatProps {
  moduleTitle: string;
  objective: string;
  topic: string;
}

interface ChatMessage {
  id: number;
  role: 'ai' | 'user';
  text: string;
}

const suggestedPrompts = [
  'Can you give me an example?',
  'Let me try to answer.',
  'Please correct me.',
];

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
      <path
        d="m4 5 16 7-16 7 3-7-3-7Zm3 7h13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LearningChat({ moduleTitle, objective, topic }: LearningChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'ai',
      text: `Assalamu'alaikum! Today we will focus on “${topic}”. I will help you stay on this topic and improve each answer. To begin, what do you already know about ${topic.toLowerCase()}?`,
    },
  ]);
  const [answer, setAnswer] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [turnCount, setTurnCount] = useState(0);
  const messageIdRef = useRef(2);
  const messageListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const messageList = messageListRef.current;
    if (!messageList) return;

    messageList.scrollTo({ top: messageList.scrollHeight, behavior: 'smooth' });
  }, [messages, isThinking]);

  function sendAnswer(text = answer) {
    const trimmedAnswer = text.trim();
    if (!trimmedAnswer || isThinking) return;

    const nextTurn = turnCount + 1;
    setMessages((current) => [
      ...current,
      { id: messageIdRef.current++, role: 'user', text: trimmedAnswer },
    ]);
    setAnswer('');
    setTurnCount(nextTurn);
    setIsThinking(true);

    window.setTimeout(() => {
      const followUps = [
        `Good start. For “${topic}”, try adding one specific example. Can you explain it in two or three sentences?`,
        `Your idea is clear. A more natural phrase could be “In my experience...”. Now, how does that phrase connect to ${topic.toLowerCase()}?`,
        `Nice progress. Let's stay with “${topic}”. What question would you ask another person about this topic?`,
        `Well done. Please summarize your main idea about ${topic.toLowerCase()} using one clear B1-level sentence.`,
      ];
      const reply =
        followUps[(nextTurn - 1) % followUps.length] ??
        `Let's continue practicing “${topic}” with one clear example.`;

      setMessages((current) => [
        ...current,
        { id: messageIdRef.current++, role: 'ai', text: reply },
      ]);
      setIsThinking(false);
    }, 700);
  }

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/60 bg-[#fff9e9] shadow-[0_12px_35px_rgba(91,58,24,0.2)] sm:rounded-[2rem]">
      <header className="shrink-0 border-b border-[#ead8b7] bg-white/60 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-[#2f6a43] text-xs font-black text-white shadow-[0_4px_0_#245234]">
              AI
              <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-[#fff9e9] bg-[#f2b84b]" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-black">Kaifa Learning Partner</p>
              <p className="truncate text-xs text-[#75644f]">{moduleTitle}</p>
            </div>
          </div>
          <span className="shrink-0 rounded-xl bg-[#e8f1e8] px-3 py-1.5 text-[10px] font-black text-[#2f6a43]">
            Fokus terjaga
          </span>
        </div>
      </header>

      <div
        ref={messageListRef}
        className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4 sm:space-y-5 sm:px-6 sm:py-6"
        aria-live="polite"
      >
        <div className="mx-auto max-w-lg rounded-2xl bg-[#f4ead6] px-4 py-2.5 text-center text-[10px] leading-4 font-bold text-[#75644f] sm:text-[11px]">
          AI akan memberi feedback dan mengarahkan percakapan kembali ke topik “{topic}”.
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-2.5 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'ai' && (
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#2f6a43] text-[10px] font-black text-white">
                AI
              </span>
            )}
            <div
              className={`max-w-[86%] rounded-2xl px-3.5 py-3 text-sm leading-6 shadow-sm sm:max-w-[72%] sm:rounded-3xl sm:px-4 ${
                message.role === 'user'
                  ? 'rounded-br-lg bg-[#7154b7] text-white'
                  : 'rounded-bl-lg border border-[#ead8b7] bg-white text-[#49321d]'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-xl bg-[#2f6a43] text-[10px] font-black text-white">
              AI
            </span>
            <span className="flex gap-1 rounded-2xl border border-[#ead8b7] bg-white px-4 py-3">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-1.5 animate-bounce rounded-full bg-[#7154b7]"
                  style={{ animationDelay: `${dot * 120}ms` }}
                />
              ))}
            </span>
          </div>
        )}
      </div>

      <footer className="shrink-0 border-t border-[#ead8b7] bg-white/70 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendAnswer(prompt)}
              className="shrink-0 rounded-full border border-[#d9c4a0] bg-[#fff9e9] px-3 py-2 text-[10px] font-bold text-[#75644f] transition hover:border-[#7154b7] hover:text-[#65499d]"
            >
              {prompt}
            </button>
          ))}
        </div>
        <form
          className="flex min-w-0 gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            sendAnswer();
          }}
        >
          <label htmlFor="learning-answer" className="sr-only">
            Tulis jawaban
          </label>
          <textarea
            id="learning-answer"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                sendAnswer();
              }
            }}
            rows={1}
            placeholder="Tulis jawaban atau pertanyaanmu..."
            className="min-h-12 min-w-0 flex-1 resize-none rounded-2xl border border-[#d9c4a0] bg-[#fffdf7] px-4 py-3 text-base text-[#2f2518] placeholder:text-[#9d8c73] focus:border-[#7154b7] focus:ring-4 focus:ring-[#7154b7]/15 focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            disabled={!answer.trim() || isThinking}
            className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#7154b7] text-white shadow-[0_5px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/30 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40"
            aria-label="Kirim jawaban"
          >
            <SendIcon />
          </button>
        </form>
        <p className="mt-2 hidden text-[10px] text-[#8b765a] sm:block">Target sesi: {objective}</p>
      </footer>
    </section>
  );
}
