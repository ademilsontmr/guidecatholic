/**
 * POST /verify-payment { sessionId, checkoutId } -> { paid: boolean }
 *
 * Asks Stripe whether this Checkout Session was paid. The quiz session ID must match the one
 * create-checkout.js stored in the metadata, so one payment only unlocks the quiz it was made for.
 * "paid: false" is a definite answer from Stripe; anything we could not check is an error status.
 */
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  const { sessionId, checkoutId } = body ?? {};
  if (typeof sessionId !== "string" || !sessionId) {
    return json({ error: "Missing sessionId" }, 400);
  }
  if (typeof checkoutId !== "string" || !/^cs_[A-Za-z0-9_]+$/.test(checkoutId)) {
    return json({ error: "Invalid checkoutId" }, 400);
  }

  try {
    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${checkoutId}`, {
      headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` },
    });

    // Stripe does not know this checkout: nothing was paid.
    if (response.status === 404) return json({ paid: false });

    const checkout = await response.json();
    if (!response.ok) {
      console.error("Stripe verification error:", checkout.error);
      return json({ error: "Could not verify payment" }, 502);
    }

    // "no_payment_required" is a checkout completed with a 100% discount.
    const settled = checkout.payment_status === "paid" || checkout.payment_status === "no_payment_required";
    return json({
      paid: checkout.status === "complete" && settled && checkout.metadata?.sessionId === sessionId,
    });
  } catch (err) {
    console.error("Payment verification failed:", err);
    return json({ error: "Could not verify payment" }, 502);
  }
}
