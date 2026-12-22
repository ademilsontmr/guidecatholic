import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check, ChevronDown, Church, Download, HandHeart, Heart, Loader2, RotateCcw, Share2, Sparkles, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { ResultLevel } from "@/data/quizQuestions";
import { WEEKDAYS, type AreaKey } from "@/data/lifeGuide/personal";
import { buildQuizResult } from "@/lib/quizResult";
import { cn } from "@/lib/utils";

interface ResultScreenProps {
  level: ResultLevel;
  userName: string;
  answers: number[];
  onRestart: () => void;
}

const ICONS: Record<AreaKey, LucideIcon> = {
  eucharist: Church,
  prayer: HandHeart,
  formation: BookOpen,
  devotion: Heart,
  witness: Sparkles,
};

const SECTIONS = [
  ["portrait", "Your portrait"],
  ["first-steps", "First steps"],
  ["patron", "Your patron"],
  ["plan", "Four-week plan"],
  ["guide", "Your guide"],
] as const;

const INSIDE = [
  { part: "Your portrait", items: ["A letter to begin", "Your five areas, one by one", "Your patron saint"] },
  { part: "The faith we profess", items: ["What Catholics believe", "The story of salvation", "The Church and her history"] },
  { part: "The faith we celebrate", items: ["Sacraments and the Mass", "The Real Presence", "Confession and examination of conscience"] },
  { part: "The faith we live", items: ["Beatitudes and works of mercy", "Virtues, gifts and fruits", "Death, judgment and hope"] },
  { part: "The faith we pray", items: ["Four ways to pray", "The Rosary, Mary and the saints", "A treasury of prayers"] },
  { part: "Your way forward", items: ["Your four-week plan", "A rule of life", "A prayer journal"] },
];

const READ_NEXT = [
  { to: "/daily-mass-readings/", title: "Today's Mass readings", note: "Pray with the Church today" },
  { to: "/blog/how-to-go-to-confession/", title: "How to go to Confession", note: "Step by step, without fear" },
  { to: "/rosary/", title: "Pray the Rosary", note: "Every prayer and mystery" },
];

const PLAN_KEY = "gc_life_plan";

/** Ticked days of the plan, kept in this browser for this set of answers. */
function usePlanProgress(id: string) {
  const [done, setDone] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PLAN_KEY) || "null");
      return saved?.id === id && Array.isArray(saved.done) ? saved.done : [];
    } catch {
      return [];
    }
  });
  const toggle = (day: string) => {
    const next = done.includes(day) ? done.filter((d) => d !== day) : [...done, day];
    setDone(next);
    try {
      localStorage.setItem(PLAN_KEY, JSON.stringify({ id, done: next }));
    } catch {
      // Private browsing: the ticks last until the page closes.
    }
  };
  return { done, toggle };
}

function LatinCross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M10.6 1.5h2.8v5.6h5.1v2.8h-5.1v12.6h-2.8V9.9H5.5V7.1h5.1z" />
    </svg>
  );
}

function ScoreRing({ score }: { score: number }) {
  const r = 52;
  const length = 2 * Math.PI * r;
  return (
    <div className="relative h-32 w-32 shrink-0" role="img" aria-label={`Your result: ${score} percent`}>
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" strokeWidth="7" className="stroke-white/15" />
        {score > 0 && (
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-accent" strokeDasharray={`${(length * score) / 100} ${length}`} />
        )}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-white" aria-hidden="true">
        {score}%
      </span>
    </div>
  );
}

function BookCover({ name }: { name: string }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-52 sm:w-60">
      <div className="absolute inset-y-1.5 -right-2 left-3 rounded-r-md bg-[#f3ead6] shadow-2xl" />
      <div className="relative flex aspect-[17/22] flex-col items-center rounded-r-md rounded-l-sm bg-[#0c4283] p-3 text-center text-white shadow-2xl">
        <div className="flex h-full w-full flex-col items-center justify-between border border-accent/80 px-3 py-6">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/70">
            <LatinCross className="h-8 w-8 text-[#e3ad3a]" />
          </span>
          <span className="font-display text-2xl font-bold leading-tight">Catholic<br />Life Guide</span>
          <span className="w-full">
            <span className="block text-xs text-white/75">Prepared for</span>
            <span className="block truncate font-display text-base text-[#e3ad3a]">{name}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-lg leading-relaxed text-text-muted">{children}</p>}
    </div>
  );
}

export const ResultScreen = ({ level, userName, answers, onRestart }: ResultScreenProps) => {
  const result = useMemo(() => buildQuizResult(answers), [answers]);
  const { score, letter, areas, strongest, weakest, firstSteps, saint, weeks } = result;
  const name = userName.trim();
  const firstName = name.split(/\s+/)[0];

  const [openArea, setOpenArea] = useState<AreaKey | null>(weakest.area.key);
  const [week, setWeek] = useState(0);
  const { done, toggle } = usePlanProgress(answers.join("-"));
  const [pdf, setPdf] = useState<"idle" | "working" | "ready">("idle");
  const pdfUrl = useRef<string | null>(null);

  useEffect(() => () => {
    if (pdfUrl.current) URL.revokeObjectURL(pdfUrl.current);
  }, []);

  const downloadGuide = async () => {
    if (pdf === "working") return;
    try {
      if (!pdfUrl.current) {
        setPdf("working");
        const { createLifeGuidePdf } = await import("@/utils/lifeGuidePdf");
        pdfUrl.current = URL.createObjectURL(await createLifeGuidePdf({ userName: name, levelTitle: level.title, result }));
      }
      const link = document.createElement("a");
      link.href = pdfUrl.current;
      link.download = "Catholic-Life-Guide.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setPdf("ready");
    } catch (error) {
      console.error("PDF error:", error);
      setPdf("idle");
      toast.error("We could not create your guide. Check your connection and try again.");
    }
  };

  const share = async () => {
    const text = "I took this quiz about Catholic life and it gave me a lot to pray about.";
    const url = "https://guidecatholic.com/quiz-intro/";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Guide Catholic", text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        toast.success("Link copied");
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) toast.error("Unable to share. Please try again.");
    }
  };

  const downloadButton = (
    <Button
      onClick={downloadGuide}
      disabled={pdf === "working"}
      size="lg"
      className="h-14 w-full bg-accent px-8 text-base font-bold text-[#092c5c] hover:bg-accent/90 sm:w-auto"
    >
      {pdf === "working" ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Download className="mr-2 h-5 w-5" />}
      {pdf === "working" ? "Preparing your guide..." : pdf === "ready" ? "Download again" : "Download my guide"}
    </Button>
  );

  const openLink = pdf === "ready" && pdfUrl.current && (
    <a href={pdfUrl.current} target="_blank" rel="noopener" className="text-sm text-white underline underline-offset-4">
      Did not download? Open it here
    </a>
  );

  const current = weeks[week];
  const total = weeks.length * WEEKDAYS.length;

  return (
    <main>
      {/* Hero */}
      <section className="bg-[#092c5c] text-white">
        <div className="container mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 sm:py-16 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white [overflow-wrap:anywhere] sm:text-5xl">
              {firstName ? `${firstName}, here is your portrait of faith` : "Here is your portrait of faith"}
            </h1>
            <div className="mt-8 flex items-center gap-6">
              <ScoreRing score={score} />
              <div>
                <p className="font-display text-2xl font-bold text-[#e3ad3a]">{level.title}</p>
                <p className="mt-2 max-w-sm leading-relaxed text-white/80">
                  This is a map, not a verdict. No quiz can measure how much God loves you.
                </p>
              </div>
            </div>
            <div className="mt-9 flex flex-col items-start gap-4">
              {downloadButton}
              {openLink || <p className="text-sm text-white/75">A PDF book made from your answers, ready to print or keep on your phone</p>}
            </div>
          </div>
          <BookCover name={name || "You"} />
        </div>
      </section>

      {/* Section links */}
      <nav aria-label="On this page" className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <ul className="container mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 [scrollbar-width:none]">
          {SECTIONS.map(([id, label]) => (
            <li key={id} className="shrink-0">
              <a href={`#${id}`} className="block px-3 py-4 text-sm font-semibold text-text-muted hover:text-primary">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container mx-auto max-w-6xl space-y-20 px-5 py-14 sm:space-y-24 sm:py-20">
        {/* Letter and areas */}
        <section id="portrait" className="scroll-mt-20">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed text-text">
              <h2 className="font-display text-3xl font-bold text-primary [overflow-wrap:anywhere] sm:text-4xl">{firstName ? `Dear ${firstName},` : "Welcome,"}</h2>
              {letter.letter.map((p) => <p key={p}>{p}</p>)}
            </div>
            <figure className="self-center rounded-2xl bg-accent/10 p-8">
              <blockquote className="font-display text-xl leading-relaxed text-primary">{letter.verse.text}</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-accent">{letter.verse.ref}</figcaption>
            </figure>
          </div>

          <div className="mt-14">
            <h3 className="mb-5 font-display text-2xl font-bold text-primary">Your five areas</h3>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              {areas.map(({ area, score: areaScore, status, message, best, next }) => {
                const Icon = ICONS[area.key];
                const open = openArea === area.key;
                return (
                  <div key={area.key} className="border-b border-border last:border-0">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`area-${area.key}`}
                      onClick={() => setOpenArea(open ? null : area.key)}
                      className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 p-5 text-left hover:bg-muted/50 sm:px-7"
                    >
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <span className="text-lg font-semibold text-text">{area.label}</span>
                          <span className="text-sm text-text-muted">{status} · {areaScore}%</span>
                        </span>
                        <span className="mt-2.5 block h-2 overflow-hidden rounded-full bg-muted">
                          <span className="block h-full rounded-full bg-primary" style={{ width: `${areaScore}%` }} />
                        </span>
                      </span>
                      <ChevronDown className={cn("h-5 w-5 text-text-muted transition-transform motion-reduce:transition-none", open && "rotate-180")} aria-hidden="true" />
                    </button>
                    <div id={`area-${area.key}`} hidden={!open} className="px-5 pb-7 sm:px-7 sm:pl-[4.25rem]">
                      <p className="max-w-3xl leading-relaxed text-text">{message}</p>
                      <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                        {best.points >= 2 && (
                          <div>
                            <dt className="font-semibold text-primary">A gift to give thanks for: {best.topic}</dt>
                            <dd className="mt-1 text-text-muted">You answered: {best.answer}</dd>
                          </div>
                        )}
                        <div>
                          <dt className="font-semibold text-primary">Your next step: {next.topic}</dt>
                          <dd className="mt-1 text-text">{next.step}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                );
              })}
            </div>
            {strongest.score !== weakest.score && (
              <p className="mt-5 max-w-3xl leading-relaxed text-text-muted">
                Your strongest area is <strong className="text-text">{strongest.area.label}</strong>. Your plan begins with{" "}
                <strong className="text-text">{weakest.area.label}</strong>, where one small change will be felt the most.
              </p>
            )}
          </div>
        </section>

        {/* First steps */}
        <section id="first-steps" className="scroll-mt-20">
          <SectionTitle title="Begin with these three">
            Not thirty things. Start with the first, and add the next when it has become a habit.
          </SectionTitle>
          <ol className="grid gap-8 md:grid-cols-3">
            {firstSteps.map(({ topic, step }, i) => (
              <li key={topic} className="border-t-2 border-accent pt-5">
                <span className="font-display text-4xl font-bold text-accent" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-primary">{topic}</h3>
                <p className="mt-2 leading-relaxed text-text">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Patron saint */}
        <section id="patron" className="scroll-mt-20">
          <SectionTitle title="A friend in heaven for this season">
            Chosen from your answers, because this saint understands the step in front of you.
          </SectionTitle>
          <div className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[1.35fr_1fr]">
            <div className="p-7 sm:p-10">
              <h3 className="font-display text-3xl font-bold text-primary">{saint.name}</h3>
              <p className="mt-2 text-accent">{saint.title}, {saint.dates}. Feast: {saint.feast}</p>
              <p className="mt-5 text-lg leading-relaxed text-text">{saint.story}</p>
              <p className="mt-5 font-semibold leading-relaxed text-primary">{saint.lesson}</p>
            </div>
            <div className="flex flex-col justify-center bg-[#092c5c] p-7 text-white sm:p-10">
              <LatinCross className="h-7 w-7 text-[#e3ad3a]" />
              <h4 className="mt-4 font-display text-xl font-bold text-white">Pray with {saint.name}</h4>
              <p className="mt-3 text-lg leading-relaxed text-white/90">{saint.prayer}</p>
            </div>
          </div>
        </section>

        {/* Plan */}
        <section id="plan" className="scroll-mt-20">
          <SectionTitle title="Your four-week plan">
            One theme a week and one small act a day. Tick each day as you go; this browser will remember. If you miss one, take up the next.
          </SectionTitle>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Choose a week">
            {weeks.map((w, i) => (
              <button
                key={w.area.key}
                type="button"
                aria-pressed={week === i}
                onClick={() => setWeek(i)}
                className={cn(
                  "rounded-xl border p-4 text-left",
                  week === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-text hover:border-primary/50",
                )}
              >
                <span className="block text-sm opacity-80">Week {i + 1}</span>
                <span className="mt-0.5 block font-semibold leading-snug">{w.theme}</span>
              </button>
            ))}
          </div>
          <ul className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
            {current.days.map((day, i) => {
              const id = `${current.area.key}-${i}`;
              const checked = done.includes(id);
              return (
                <li key={id} className="border-b border-border last:border-0">
                  <label className="flex cursor-pointer items-start gap-4 p-4 hover:bg-muted/50 sm:px-6">
                    <input type="checkbox" checked={checked} onChange={() => toggle(id)} className="peer sr-only" />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                        checked ? "border-primary bg-primary text-primary-foreground" : "border-primary/40",
                      )}
                    >
                      {checked && <Check className="h-4 w-4" strokeWidth={3} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap justify-between gap-x-4">
                        <span className="font-semibold text-text">{WEEKDAYS[i]}: {day.title}</span>
                        <span className="text-sm text-text-muted">{day.minutes}</span>
                      </span>
                      <span className="mt-1 block leading-relaxed text-text-muted">{day.action}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm text-text-muted" aria-live="polite">{done.length} of {total} days completed</p>
        </section>
      </div>

      {/* The guide */}
      <section id="guide" className="scroll-mt-14 bg-[#092c5c] text-white">
        <div className="container mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">Your guide goes much deeper than this page</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/80">
            It is a companion for the whole of Catholic life, with references to Scripture and the Catechism so you can always go to the source.
          </p>
          <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {INSIDE.map(({ part, items }) => (
              <div key={part}>
                <h3 className="font-display text-lg font-bold text-[#e3ad3a]">{part}</h3>
                <ul className="mt-2 space-y-1.5 text-white/90">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-11 flex flex-col items-start gap-4">
            {downloadButton}
            {openLink}
          </div>
        </div>
      </section>

      {/* Next */}
      <section className="container mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-2xl font-bold text-primary">Take one step today</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {READ_NEXT.map(({ to, title, note }) => (
            <li key={to}>
              <Link to={to} className="flex h-full items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 hover:border-primary/50">
                <span>
                  <span className="block font-semibold text-primary">{title}</span>
                  <span className="mt-1 block text-sm text-text-muted">{note}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button onClick={share} variant="outline" className="h-12"><Share2 className="mr-2 h-4 w-4" />Share the quiz with a friend</Button>
          <Button onClick={onRestart} variant="ghost" className="h-12"><RotateCcw className="mr-2 h-4 w-4" />Take the quiz again</Button>
        </div>
      </section>
    </main>
  );
};
