/** Quiz results saved in the browser while the visitor pays on Stripe, and the check that they paid. */

const STORAGE_KEY = "gc_quiz_session";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export interface QuizSessionData {
  userName: string;
  answers: number[];
  score: number;
  maxScore: number;
  createdAt: number;
  /** Stripe Checkout Session ID (cs_…), set once checkout has been created. */
  checkoutId?: string;
}

export type SavedQuizSession = QuizSessionData & { id: string };

function readSessions(): Record<string, QuizSessionData> {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return stored && typeof stored === "object" ? (stored as Record<string, QuizSessionData>) : {};
  } catch {
    return {};
  }
}

/** Saves one session and drops those older than 30 days. */
export function saveQuizSession(id: string, data: QuizSessionData): void {
  const kept = Object.entries(readSessions()).filter(([, s]) => Date.now() - s.createdAt < MAX_AGE_MS);
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...Object.fromEntries(kept), [id]: data }));
}

/** Saved sessions, newest first. */
export function listQuizSessions(): SavedQuizSession[] {
  return Object.entries(readSessions())
    .map(([id, data]) => ({ ...data, id }))
    .sort((a, b) => b.createdAt - a.createdAt);
}

/** Asks our server, which asks Stripe. Throws when the payment could not be checked. */
export async function isPaid(sessionId: string, checkoutId: string): Promise<boolean> {
  const response = await fetch("/verify-payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, checkoutId }),
  });
  if (!response.ok) throw new Error(`Payment check failed (${response.status})`);
  const data: { paid?: unknown } = await response.json();
  return data.paid === true;
}
