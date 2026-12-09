/**
 * Admin FAQ input → stored page FAQ: [{ q, a }] plain text.
 * Answers are rendered escaped (client RichText / server rich()), with optional [label](/path/) links,
 * so HTML is stripped here rather than sanitised.
 * Returns undefined when the request has no `faq` key, so older admin clients never wipe stored FAQs;
 * an empty array clears them.
 */
export const FAQ_MAX_ITEMS = 20;
export const FAQ_Q_MAX = 300;
export const FAQ_A_MAX = 1500;

const text = (v, max) => String(v ?? '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

export function cleanFaq(input) {
  if (input === undefined) return undefined;
  if (!Array.isArray(input)) throw Object.assign(new Error('FAQ must be a list.'), { status: 400 });
  const out = input
    .map((f) => ({ q: text(f?.q ?? f?.question, FAQ_Q_MAX), a: text(f?.a ?? f?.answer, FAQ_A_MAX) }))
    .filter((f) => f.q && f.a);
  if (out.length > FAQ_MAX_ITEMS) {
    throw Object.assign(new Error(`Up to ${FAQ_MAX_ITEMS} FAQs per page.`), { status: 400 });
  }
  return out;
}
