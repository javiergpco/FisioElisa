import React, { useCallback, useEffect, useState } from 'react';
import { saveConsent, useCookieConsent, useOpenCookieSettings } from './cookieConsent';

interface CookieBannerProps {
  onOpenPolicy: () => void;
}

const buttonBase =
  'rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50';
// Aceptar y Rechazar con el mismo peso visual (Guía de cookies de la AEPD).
const mainButton = `${buttonBase} bg-brand-secondary text-white hover:bg-brand-secondary/90`;
const secondaryButton = `${buttonBase} border border-brand-secondary/30 text-brand-secondary hover:bg-brand-secondary/5`;

/**
 * Aviso de cookies (primera capa) y panel de configuración.
 * Se muestra hasta que la persona acepta, rechaza o guarda su configuración.
 */
export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPolicy }) => {
  const consent = useCookieConsent();
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [terceros, setTerceros] = useState(false);

  useEffect(() => {
    // Se abre si no hay decisión y se cierra cuando se decide (también desde el mapa del pie).
    setOpen(!consent);
    if (consent) setShowSettings(false);
  }, [consent]);

  const openSettings = useCallback(() => {
    setTerceros(consent?.terceros ?? false);
    setShowSettings(true);
    setOpen(true);
  }, [consent]);
  useOpenCookieSettings(openSettings);

  const decide = (value: boolean) => {
    saveConsent(value);
    setShowSettings(false);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] p-3 md:p-5"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-2xl text-brand-text">
        <h2 id="cookie-banner-title" className="text-base font-bold text-brand-secondary">
          {showSettings ? 'Configurar cookies' : 'Esta web usa cookies'}
        </h2>

        {!showSettings ? (
          <p className="mt-2 text-sm leading-relaxed">
            Usamos cookies técnicas propias, necesarias para que la web funcione y recordar tu elección. Con tu permiso,
            también se cargan cookies de terceros de Google Maps para mostrarte el mapa de la clínica. Puedes aceptarlas,
            rechazarlas o configurarlas, y cambiar de opinión cuando quieras. Más información en la{' '}
            <button
              type="button"
              onClick={onOpenPolicy}
              className="font-semibold text-brand-secondary underline underline-offset-2 hover:text-brand-primary"
            >
              Política de Cookies
            </button>
            .
          </p>
        ) : (
          <div className="mt-3 space-y-3 text-sm">
            <div className="flex items-start justify-between gap-4 rounded-lg bg-gray-50 p-3">
              <div>
                <p className="font-semibold text-brand-secondary">Técnicas (necesarias)</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Permiten que la web funcione y guardan tu elección sobre cookies. No se pueden desactivar.
                </p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-brand-primary">Siempre activas</span>
            </div>
            <label className="flex items-start justify-between gap-4 rounded-lg bg-gray-50 p-3 cursor-pointer">
              <div>
                <p className="font-semibold text-brand-secondary">Terceros: Google Maps</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Muestran el mapa de la clínica. Google puede usarlas para sus propios fines (preferencias,
                  seguridad y publicidad).
                </p>
              </div>
              <input
                type="checkbox"
                checked={terceros}
                onChange={(e) => setTerceros(e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-brand-primary"
              />
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {!showSettings ? (
            <>
              <button type="button" onClick={() => openSettings()} className={secondaryButton}>
                Configurar
              </button>
              <button type="button" onClick={() => decide(false)} className={mainButton}>
                Rechazar
              </button>
              <button type="button" onClick={() => decide(true)} className={mainButton}>
                Aceptar
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => decide(false)} className={secondaryButton}>
                Rechazar todas
              </button>
              <button type="button" onClick={() => decide(terceros)} className={mainButton}>
                Guardar mi elección
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
