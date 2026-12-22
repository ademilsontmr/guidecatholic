import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { QuizHeader } from "@/components/quiz/QuizHeader";
import { ResultScreen } from "@/components/quiz/ResultScreen";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle } from "lucide-react";
import { useNoAds } from "@/lib/adsense";
import { getResultLevel } from "@/data/quizQuestions";
import { isPaid, listQuizSessions, saveQuizSession, type QuizSessionData } from "@/lib/quizPayment";

type Status = "checking" | "paid" | "unpaid" | "error";

/** Without the success link we check the latest checkouts, in case an abandoned one came after the paid one. */
const MAX_CHECKS = 5;

const ResultadoPage = () => {
  useNoAds();
  const navigate = useNavigate();
  const [status, setStatus] = useState<Status>("checking");
  const [sessionData, setSessionData] = useState<QuizSessionData | null>(null);

  const checkPayment = useCallback(async () => {
    setStatus("checking");

    // Stripe's success link carries ?sid=<quiz session>&cs=<checkout session>
    const params = new URLSearchParams(window.location.search);
    const sid = params.get("sid");
    const cs = params.get("cs");
    const saved = listQuizSessions();

    const returned = saved.find((s) => s.id === sid);
    if (returned && cs && returned.checkoutId !== cs) {
      returned.checkoutId = cs;
      const { id, ...data } = returned;
      saveQuizSession(id, data);
    }

    if (saved.length === 0 && !sid) {
      navigate("/quiz", { replace: true });
      return;
    }

    const candidates = (returned ? [returned] : saved).filter((s) => s.checkoutId).slice(0, MAX_CHECKS);
    let failed = false;
    for (const candidate of candidates) {
      try {
        if (await isPaid(candidate.id, candidate.checkoutId!)) {
          setSessionData(candidate);
          setStatus("paid");
          window.history.replaceState(window.history.state, "", "/result/");
          return;
        }
      } catch (err) {
        console.error("Payment check error:", err);
        failed = true;
      }
    }
    setStatus(failed ? "error" : "unpaid");
  }, [navigate]);

  useEffect(() => {
    checkPayment();
  }, [checkPayment]);

  if (status === "checking") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-4" />
          <p className="text-text-muted">Confirming your payment...</p>
        </div>
      </div>
    );
  }

  if (status !== "paid" || !sessionData) {
    const failed = status === "error";
    return (
      <>
        <Helmet>
          <title>Payment Not Confirmed - Guide Catholic</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <div className="min-h-screen bg-background">
          <QuizHeader />
          <main className="container mx-auto px-4 py-16 max-w-lg text-center" role="alert">
            <h1 className="font-display text-2xl font-bold text-text mb-4">
              {failed ? "We could not check your payment" : "Your payment is not confirmed yet"}
            </h1>
            <p className="text-text-muted mb-8">
              {failed
                ? "Something went wrong while contacting our payment provider. Please try again in a moment. If you already paid, do not pay again."
                : "Your results unlock as soon as the payment is confirmed. If you just paid, check again. Please use the same browser you took the quiz in."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={checkPayment}>Check again</Button>
              {!failed && (
                <Button variant="outline" onClick={() => navigate("/get-result")}>
                  Go to payment
                </Button>
              )}
            </div>
            <p className="text-sm text-text-muted mt-8">
              Already paid and still seeing this?{" "}
              <Link to="/contact/" className="text-accent underline underline-offset-2">
                Contact us
              </Link>
            </p>
          </main>
        </div>
      </>
    );
  }

  const maxPoints = sessionData.answers.length * 3 || 90;
  const scorePercent = Math.min(100, Math.round((sessionData.score / maxPoints) * 100));
  const level = getResultLevel(scorePercent);

  return (
    <>
      <Helmet>
        <title>Your Catholic Life Assessment Results - Guide Catholic</title>
        <meta name="description" content="Discover your personalized Catholic spiritual growth plan based on your assessment results." />
        <link rel="canonical" href="https://guidecatholic.com/result/" />
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <QuizHeader />

        {/* Payment confirmed banner */}
        <div className="bg-green-50 border-b border-green-200 py-2">
          <div className="container mx-auto px-4 flex items-center justify-center gap-2 text-sm text-green-700">
            <CheckCircle className="w-4 h-4" />
            <span>Payment confirmed — your personalized guide is ready!</span>
          </div>
        </div>

        <ResultScreen
          score={scorePercent}
          level={level}
          userName={sessionData.userName}
          answers={sessionData.answers}
          onRestart={() => navigate("/quiz")}
        />
      </div>
    </>
  );
};

export default ResultadoPage;
