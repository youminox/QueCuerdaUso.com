export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quecuerdauso-chat";

export const OPEN_CHAT_EVENT = "qcu-open-chat";
export const PREFILL_CALC_EVENT = "qcu-prefill-calc";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToCalculator(preset?: {
  racketId?: string;
  level?: string;
  priority?: string;
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_CALC_EVENT, { detail: preset }));
  }
  const el = document.getElementById("calculadora");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora/";
  }
}
