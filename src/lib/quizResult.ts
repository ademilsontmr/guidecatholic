import { questions } from "@/data/quizQuestions";
import {
  AREAS, LEVEL_LETTERS, PLANS, SAINTS, STEPS,
  type Area, type LevelLetter, type PlanDay, type Saint, type Verse,
} from "@/data/lifeGuide/personal";

export interface AnsweredQuestion {
  topic: string;
  /** The option the reader chose. */
  answer: string;
  points: number;
  step: string;
}

export interface AreaResult {
  area: Area;
  score: number;
  status: "Strong" | "Growing" | "Beginning";
  message: string;
  /** The reader's best answer in this area, and the one with most room to grow. */
  best: AnsweredQuestion;
  next: AnsweredQuestion;
}

export interface QuizResult {
  score: number;
  letter: LevelLetter;
  verse: Verse;
  areas: AreaResult[];
  strongest: AreaResult;
  weakest: AreaResult;
  /** Three practices to begin with, most room to grow first, no two from one area. */
  firstSteps: AnsweredQuestion[];
  saint: Saint;
  weeks: { area: Area; theme: string; days: PlanDay[] }[];
}

const MAX_POINTS = 3;

function percent(points: number[]): number {
  return Math.round((points.reduce((a, b) => a + b, 0) / (points.length * MAX_POINTS)) * 100);
}

/** One value per question. A missing answer counts as zero. */
function toPoints(answers: number[]): number[] {
  return questions.map((_, i) => Math.min(MAX_POINTS, Math.max(0, Number(answers[i]) || 0)));
}

/** The overall result, in percent. */
export function quizScore(answers: number[]): number {
  return percent(toPoints(answers));
}

export function buildQuizResult(answers: number[]): QuizResult {
  const points = toPoints(answers);

  const answered = questions.map((q, i): AnsweredQuestion => ({
    topic: STEPS[i].topic,
    answer: q.options.find((o) => o.points === points[i])?.label ?? "",
    points: points[i],
    step: points[i] >= 2.5 ? STEPS[i].deepen : STEPS[i].start,
  }));

  const areas = AREAS.map((area): AreaResult => {
    const [first, last] = area.range;
    const own = answered.slice(first, last + 1);
    const score = percent(points.slice(first, last + 1));
    const next = own.reduce((a, b) => (b.points < a.points ? b : a));
    // Prefer a different question from `next` when every answer is the same.
    const best = own.filter((q) => q !== next).reduce((a, b) => (b.points > a.points ? b : a));
    const status = score >= 75 ? "Strong" : score >= 45 ? "Growing" : "Beginning";
    return {
      area, score, status, next, best,
      message: status === "Strong" ? area.strong : status === "Growing" ? area.growing : area.tender,
    };
  });

  const byNeed = [...areas].sort((a, b) => a.score - b.score);
  const weakest = byNeed[0];
  const score = percent(points);
  const letter = LEVEL_LETTERS.find((l) => score >= l.min)!;

  return {
    score,
    letter,
    verse: letter.verse,
    areas,
    strongest: byNeed[byNeed.length - 1],
    weakest,
    firstSteps: byNeed.slice(0, 3).map((a) => a.next),
    saint: SAINTS[STEPS[answered.indexOf(weakest.next)].saint],
    weeks: byNeed.slice(0, 4).map(({ area }) => ({ area, ...PLANS[area.key] })),
  };
}
