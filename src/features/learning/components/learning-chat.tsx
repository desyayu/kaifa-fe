'use client';

import { useEffect, useRef, useState } from 'react';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

interface LearningChatProps {
  initialParagraph?: string | undefined;
  initialReply?: string | undefined;
  language: SyllabusLanguage;
  moduleTitle: string;
  objective: string;
  topic: string;
}

interface ChatMessage {
  id: number;
  role: 'ai' | 'user';
  text: string;
}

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

function PlayIcon({ isPlaying }: { isPlaying: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
      {isPlaying ? (
        <path d="M9 7v10M15 7v10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="m9 7 8 5-8 5V7Z" fill="currentColor" />
      )}
    </svg>
  );
}

const learningChatCopy = {
  english: {
    audioPlayError: 'AI audio could not be played. Please try again.',
    partnerName: 'Kaifa Learning Partner',
    focusKept: 'Focus maintained',
    listen: 'Listen',
    playing: 'Playing...',
    playAiResponse: 'Play AI response',
    topicNotice: (topic: string) =>
      `AI will give feedback and guide the conversation back to “${topic}”.`,
    answerLabel: 'Write an answer',
    placeholder: 'Write your answer or question...',
    sendLabel: 'Send answer',
    speechUnavailable: 'AI audio is not available yet.',
    stopAudio: 'Stop audio',
    targetLabel: 'Session target',
    initialReply: (topic: string) =>
      `Assalamu'alaikum! Today we will focus on “${topic}”. I will help you stay on this topic and improve each answer. To begin, what do you already know about ${topic.toLowerCase()}?`,
    followUps: (topic: string) => [
      `Good start. For “${topic}”, try adding one specific example. Can you explain it in two or three sentences?`,
      `Your idea is clear. A more natural phrase could be “In my experience...”. Now, how does that phrase connect to ${topic.toLowerCase()}?`,
      `Nice progress. Let's stay with “${topic}”. What question would you ask another person about this topic?`,
      `Well done. Please summarize your main idea about ${topic.toLowerCase()} using one clear B1-level sentence.`,
    ],
    fallbackReply: (topic: string) =>
      `Let's continue practicing “${topic}” with one clear example.`,
  },
  arabic: {
    audioPlayError: 'تعذر تشغيل صوت الذكاء الاصطناعي. حاول مرة أخرى.',
    partnerName: 'شريك التعلم كايفا',
    focusKept: 'التركيز محفوظ',
    listen: 'استمع',
    playing: 'جارٍ التشغيل...',
    playAiResponse: 'تشغيل رد الذكاء الاصطناعي',
    topicNotice: (topic: string) =>
      `سيقدم الذكاء الاصطناعي ملاحظات ويعيد المحادثة إلى موضوع “${topic}”.`,
    answerLabel: 'اكتب إجابتك',
    placeholder: 'اكتب إجابتك أو سؤالك...',
    sendLabel: 'إرسال الإجابة',
    speechUnavailable: 'صوت الذكاء الاصطناعي غير متاح حالياً.',
    stopAudio: 'إيقاف الصوت',
    targetLabel: 'هدف الجلسة',
    initialReply: (topic: string) =>
      `السلام عليكم! سنركز اليوم على “${topic}”. سأساعدك على البقاء ضمن هذا الموضوع وتحسين كل إجابة. للبدء، ماذا تعرف عن هذا الموضوع؟`,
    followUps: (topic: string) => [
      `بداية جيدة. في موضوع “${topic}”، حاول إضافة مثال محدد. هل يمكنك شرحه في جملتين أو ثلاث؟`,
      `فكرتك واضحة. الآن كيف ترتبط إجابتك بموضوع “${topic}”؟`,
      `تقدم جميل. لنبق مع “${topic}”. ما السؤال الذي يمكن أن تسأله لشخص آخر عن هذا الموضوع؟`,
      `أحسنت. لخّص فكرتك الرئيسية عن “${topic}” بجملة واحدة واضحة.`,
    ],
    fallbackReply: (topic: string) => `لنواصل التدريب على “${topic}” بمثال واضح واحد.`,
  },
} satisfies Record<
  SyllabusLanguage,
  {
    audioPlayError: string;
    partnerName: string;
    focusKept: string;
    listen: string;
    playing: string;
    playAiResponse: string;
    topicNotice: (topic: string) => string;
    answerLabel: string;
    placeholder: string;
    sendLabel: string;
    speechUnavailable: string;
    stopAudio: string;
    targetLabel: string;
    initialReply: (topic: string) => string;
    followUps: (topic: string) => string[];
    fallbackReply: (topic: string) => string;
  }
>;

export function LearningChat({
  initialParagraph,
  initialReply,
  language,
  moduleTitle,
  objective,
  topic,
}: LearningChatProps) {
  const copy = learningChatCopy[language];
  const [messages, setMessages] = useState<ChatMessage[]>([
    ...(initialParagraph
      ? [
          {
            id: 1,
            role: 'ai' as const,
            text: initialParagraph,
          },
        ]
      : []),
    {
      id: initialParagraph ? 2 : 1,
      role: 'ai',
      text: initialReply ?? copy.initialReply(topic),
    },
  ]);
  const [answer, setAnswer] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [speechNotice, setSpeechNotice] = useState('');
  const [turnCount, setTurnCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const messageIdRef = useRef(initialParagraph ? 3 : 2);
  const messageListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const messageList = messageListRef.current;
    if (!messageList) return;

    messageList.scrollTo({ top: messageList.scrollHeight, behavior: 'smooth' });
  }, [messages, isThinking]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

  async function playMessage(message: ChatMessage) {
    if (playingId === message.id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }

    audioRef.current?.pause();
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }

    try {
      setPlayingId(message.id);
      setSpeechNotice('');
      const response = await fetch('/api/learning/speech/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_text: message.text }),
      });

      if (!response.ok) {
        const error = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(error?.message ?? copy.speechUnavailable);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audioUrlRef.current = audioUrl;
      audio.onended = () => {
        setPlayingId(null);
        URL.revokeObjectURL(audioUrl);
        if (audioUrlRef.current === audioUrl) audioUrlRef.current = null;
      };
      audio.onerror = () => {
        setPlayingId(null);
        setSpeechNotice(copy.audioPlayError);
        URL.revokeObjectURL(audioUrl);
        if (audioUrlRef.current === audioUrl) audioUrlRef.current = null;
      };
      await audio.play();
    } catch (error) {
      setPlayingId(null);
      setSpeechNotice(error instanceof Error ? error.message : copy.speechUnavailable);
    }
  }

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
      const followUps = copy.followUps(topic);
      const reply = followUps[(nextTurn - 1) % followUps.length] ?? copy.fallbackReply(topic);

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
              <p className="truncate text-sm font-black">{copy.partnerName}</p>
              <p className="truncate text-xs text-[#75644f]">{moduleTitle}</p>
            </div>
          </div>
          <span className="shrink-0 rounded-xl bg-[#e8f1e8] px-3 py-1.5 text-[10px] font-black text-[#2f6a43]">
            {copy.focusKept}
          </span>
        </div>
      </header>

      <div
        ref={messageListRef}
        className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4 sm:space-y-5 sm:px-6 sm:py-6"
        aria-live="polite"
      >
        <div className="mx-auto max-w-lg rounded-2xl bg-[#f4ead6] px-4 py-2.5 text-center text-[10px] leading-4 font-bold text-[#75644f] sm:text-[11px]">
          {copy.topicNotice(topic)}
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
              <p>{message.text}</p>
              {message.role === 'ai' && (
                <button
                  type="button"
                  onClick={() => playMessage(message)}
                  className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-xl bg-[#f4ead6] px-3 py-1.5 text-[11px] font-black text-[#49321d] transition hover:bg-[#ead8b7] focus-visible:ring-4 focus-visible:ring-[#7154b7]/30 focus-visible:outline-none"
                  aria-label={playingId === message.id ? copy.stopAudio : copy.playAiResponse}
                >
                  <PlayIcon isPlaying={playingId === message.id} />
                  {playingId === message.id ? copy.playing : copy.listen}
                </button>
              )}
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
        {speechNotice && <p className="mb-2 text-xs font-bold text-[#9a5b29]">{speechNotice}</p>}
        <form
          className="flex min-w-0 gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            sendAnswer();
          }}
        >
          <label htmlFor="learning-answer" className="sr-only">
            {copy.answerLabel}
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
            placeholder={copy.placeholder}
            className="min-h-12 min-w-0 flex-1 resize-none rounded-2xl border border-[#d9c4a0] bg-[#fffdf7] px-4 py-3 text-base text-[#2f2518] placeholder:text-[#9d8c73] focus:border-[#7154b7] focus:ring-4 focus:ring-[#7154b7]/15 focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            disabled={!answer.trim() || isThinking}
            className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#7154b7] text-white shadow-[0_5px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/30 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40"
            aria-label={copy.sendLabel}
          >
            <SendIcon />
          </button>
        </form>
        <p className="mt-2 hidden text-[10px] text-[#8b765a] sm:block">
          {copy.targetLabel}: {objective}
        </p>
      </footer>
    </section>
  );
}
