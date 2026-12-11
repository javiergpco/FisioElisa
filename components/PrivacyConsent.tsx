import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PrivacyPolicyContent } from './LegalPages';

export type MarketingConsent = '' | 'si' | 'no';

interface PrivacyConsentProps {
  idPrefix: string;
  accepted: boolean;
  onAcceptedChange: (value: boolean) => void;
  marketing: MarketingConsent;
  onMarketingChange: (value: MarketingConsent) => void;
}

/** Líneas que se añaden al mensaje de WhatsApp para dejar constancia del consentimiento. */
export const consentSummary = (marketing: MarketingConsent): string => {
  const lines = ['\n\n*Privacidad:* He leído y acepto la Política de Privacidad.'];
  if (marketing) {
    lines.push(`\n*Autorizo recibir ofertas de productos y servicios relacionados:* ${marketing === 'si' ? 'Sí' : 'No'}`);
  }
  return lines.join('');
};

const PolicyModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 md:p-8 shadow-xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 rounded-full p-1.5 text-gray-500 hover:bg-gray-100 hover:text-brand-secondary"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 id="privacy-modal-title" className="text-2xl font-bold text-brand-secondary mb-6 pr-8">
          Política de Privacidad
        </h2>
        <PrivacyPolicyContent />
        <button
          type="button"
          onClick={onClose}
          className="mt-8 w-full rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-[#849171]"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

/**
 * Casilla obligatoria de aceptación de la Política de Privacidad y elección (Sí / No)
 * de recibir ofertas de productos y servicios, según el texto legal de la clienta.
 */
export const PrivacyConsent: React.FC<PrivacyConsentProps> = ({
  idPrefix,
  accepted,
  onAcceptedChange,
  marketing,
  onMarketingChange,
}) => {
  const [showPolicy, setShowPolicy] = useState(false);
  const checkboxId = `${idPrefix}-privacy`;

  return (
    <div className="space-y-3 rounded-lg border border-gray-100 bg-gray-50/60 p-4 text-left">
      <p className="text-[11px] leading-relaxed text-gray-500">
        Responsable: ELISA MORILLA FERNANDEZ. Finalidad: prestarle el servicio solicitado y su facturación. Puede ejercer
        sus derechos de acceso, rectificación, supresión y demás escribiendo a elisamorillafisio@gmail.com.
      </p>

      <div className="flex items-start gap-2.5">
        <input
          id={checkboxId}
          type="checkbox"
          required
          checked={accepted}
          onChange={(e) => onAcceptedChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-brand-primary"
        />
        <label htmlFor={checkboxId} className="text-xs text-brand-text cursor-pointer">
          He leído y acepto la{' '}
          <button
            type="button"
            onClick={() => setShowPolicy(true)}
            className="font-semibold text-brand-secondary underline underline-offset-2 hover:text-brand-primary"
          >
            Política de Privacidad
          </button>
          . <span className="text-red-500" aria-hidden="true">*</span>
        </label>
      </div>

      <fieldset className="space-y-1.5">
        <legend className="text-xs text-brand-text">
          ¿Nos autoriza a ofrecerle productos y servicios relacionados con los solicitados? (opcional)
        </legend>
        <div className="flex gap-5">
          {(['si', 'no'] as const).map((value) => (
            <label key={value} className="flex items-center gap-1.5 text-xs text-brand-text cursor-pointer">
              <input
                type="radio"
                name={`${idPrefix}-marketing`}
                value={value}
                checked={marketing === value}
                onChange={() => onMarketingChange(value)}
                className="h-4 w-4 cursor-pointer accent-brand-primary"
              />
              {value === 'si' ? 'Sí' : 'No'}
            </label>
          ))}
        </div>
      </fieldset>

      {showPolicy && <PolicyModal onClose={() => setShowPolicy(false)} />}
    </div>
  );
};
