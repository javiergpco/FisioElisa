import { useEffect, useState } from 'react';

// Consentimiento de cookies. Se guarda en localStorage (almacenamiento técnico, exento de consentimiento).
// Solo hay una categoría que requiere consentimiento: las cookies de terceros del mapa de Google Maps.

const STORAGE_KEY = 'fisioelisa_cookies_consent';
const CHANGE_EVENT = 'fisioelisa:cookie-consent-change';
const OPEN_SETTINGS_EVENT = 'fisioelisa:open-cookie-settings';
/** Versión del texto de cookies: si cambia, se vuelve a pedir el consentimiento. */
const CONSENT_VERSION = 1;
/** Se vuelve a preguntar pasado este tiempo (la AEPD recomienda no más de 24 meses). */
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export interface CookieConsent {
  /** Cookies de terceros: Google Maps. */
  terceros: boolean;
  fecha: string;
  version: number;
}

export const readConsent = (): CookieConsent | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookieConsent;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (Date.now() - new Date(parsed.fecha).getTime() > MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
};

export const saveConsent = (terceros: boolean): void => {
  const consent: CookieConsent = { terceros, fecha: new Date().toISOString(), version: CONSENT_VERSION };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Sin almacenamiento (modo privado estricto): la decisión vale solo para esta visita.
  }
  window.dispatchEvent(new CustomEvent<CookieConsent>(CHANGE_EVENT, { detail: consent }));
};

/** Vuelve a abrir el panel de configuración de cookies (desde el pie o la Política de Cookies). */
export const openCookieSettings = (): void => {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
};

/** Estado actual del consentimiento; null si la persona aún no ha decidido. */
export const useCookieConsent = (): CookieConsent | null => {
  const [consent, setConsent] = useState<CookieConsent | null>(() => readConsent());
  useEffect(() => {
    const onChange = (e: Event) => setConsent((e as CustomEvent<CookieConsent>).detail);
    window.addEventListener(CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CHANGE_EVENT, onChange);
  }, []);
  return consent;
};

export const useOpenCookieSettings = (handler: () => void): void => {
  useEffect(() => {
    window.addEventListener(OPEN_SETTINGS_EVENT, handler);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
  }, [handler]);
};
