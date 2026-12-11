import { APP_NAME } from "../config";

export const LOCALES = ["pt-BR", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

// Each language is named in itself, so these labels are the same in every
// locale and live outside the dictionaries.
export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  "pt-BR": { short: "PT", name: "Português" },
  en: { short: "EN", name: "English" },
};

const ptBR = {
  documentTitle: `${APP_NAME} | Cole o link longo, leve o curto`,
  title: "Cole o link longo, leve o curto.",
  subtitle: "Enter encurta. Enter de novo copia.",
  inputLabel: "Link para encurtar",
  inputPlaceholder: "Cole seu link aqui",
  submit: "Encurtar",
  submitting: "Encurtando…",
  copy: "Copiar",
  copied: "Copiado!",
  copiedAnnouncement: (link: string) => `Copiado: ${link}`,
  open: "Abrir",
  newTabHint: "(abre em nova aba)",
  shortLabel: "Link curto",
  destinationLabel: "Destino",
  // The blank ticket before the first link. Decorative: hidden from screen
  // readers, since the subtitle already says what to do.
  blankTicket: "Seu link curto sai aqui.",
  blankDestination: "O link longo que você colar.",
  reused: "Você já tinha encurtado este link neste navegador.",
  historyTitle: "Links recentes (só neste navegador)",
  historyClear: "Limpar",
  languageLabel: "Idioma",
  themeToDark: "Mudar para o tema escuro",
  themeToLight: "Mudar para o tema claro",
  invalidUrl: "Isso não parece um link. Exemplo: https://site.com/pagina",
  // The wait is told in stages: after 3 s nothing says the server was
  // asleep yet, since a slow network looks the same from here.
  waitSlow:
    "Esperando o servidor. Se ele estava dormindo, acorda em até 1 minuto.",
  waitWaking: "O servidor está acordando. Costuma levar menos de 1 minuto.",
  // Past 40 s the page cannot know how much is left, only how long it waits.
  waitAlmost: (seconds: number) =>
    `Está mais lento que o normal. Espero até ${seconds} s antes de desistir.`,
  elapsed: (seconds: number) => `· esperando há ${seconds} s`,
  badRequest:
    "Não foi possível encurtar esse link. Confira o endereço e tente de novo.",
  rateLimited: (seconds: number) =>
    `Muitos links em pouco tempo. Tente de novo em ${seconds} s.`,
  serverError: "Algo deu errado do nosso lado. Tente de novo em instantes.",
  networkError:
    "Não consegui falar com o servidor. Verifique sua conexão e tente de novo.",
  timeoutError:
    "O servidor não respondeu a tempo. Tente de novo: ele pode já estar acordado.",
};

export type Messages = typeof ptBR;

// Typed as Messages: a missing or extra key fails the type check.
const en: Messages = {
  documentTitle: `${APP_NAME} | Paste the long link, take the short one`,
  title: "Paste the long link, take the short one.",
  subtitle: "Enter shortens. Enter again copies.",
  inputLabel: "Link to shorten",
  inputPlaceholder: "Paste your link here",
  submit: "Shorten",
  submitting: "Shortening…",
  copy: "Copy",
  copied: "Copied!",
  copiedAnnouncement: (link: string) => `Copied: ${link}`,
  open: "Open",
  newTabHint: "(opens in a new tab)",
  shortLabel: "Short link",
  destinationLabel: "Destination",
  blankTicket: "Your short link comes out here.",
  blankDestination: "The long link you paste.",
  reused: "You already shortened this link in this browser.",
  historyTitle: "Recent links (this browser only)",
  historyClear: "Clear",
  languageLabel: "Language",
  themeToDark: "Switch to dark theme",
  themeToLight: "Switch to light theme",
  invalidUrl: "That doesn't look like a link. Example: https://site.com/page",
  waitSlow:
    "Waiting for the server. If it was asleep, it wakes up within a minute.",
  waitWaking: "The server is waking up. This usually takes under a minute.",
  waitAlmost: (seconds: number) =>
    `Slower than usual. I'll wait up to ${seconds}s before giving up.`,
  elapsed: (seconds: number) => `· waiting ${seconds}s`,
  badRequest: "Couldn't shorten this link. Check the address and try again.",
  rateLimited: (seconds: number) =>
    `Too many links in a short time. Try again in ${seconds}s.`,
  serverError: "Something went wrong on our side. Try again in a moment.",
  networkError:
    "Couldn't reach the server. Check your connection and try again.",
  timeoutError:
    "The server didn't answer in time. Try again: it may be awake by now.",
};

export const messages: Record<Locale, Messages> = { "pt-BR": ptBR, en };

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale);
}
