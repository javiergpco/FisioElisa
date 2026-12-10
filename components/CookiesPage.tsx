import React from 'react';
import { CIF, DOMICILIO, EmailLink, H2, LegalLayout, LegalPageProps, TITULAR } from './LegalPages';
import { openCookieSettings } from './cookieConsent';

// Política de Cookies (segunda capa), según el art. 22.2 de la LSSICE y la Guía sobre el uso de
// cookies de la AEPD. Si se añade cualquier servicio nuevo (analítica, píxeles, vídeos...), hay que
// añadirlo a la tabla y al aviso de cookies.

interface CookieRow {
  nombre: string;
  titular: string;
  finalidad: string;
  duracion: string;
  tipo: string;
}

const COOKIES: CookieRow[] = [
  {
    nombre: 'fisioelisa_cookies_consent (almacenamiento local)',
    titular: 'Propia',
    finalidad: 'Recordar si ha aceptado o rechazado las cookies y su configuración.',
    duracion: '12 meses',
    tipo: 'Técnica (no requiere consentimiento)',
  },
  {
    nombre: 'NID, AEC, SOCS, __Secure-ENID y similares',
    titular: 'Google (Google Maps)',
    finalidad:
      'Mostrar el mapa de la clínica integrado en la web. Google puede usarlas para recordar preferencias, por seguridad y con fines publicitarios propios.',
    duracion: 'Entre 6 y 13 meses',
    tipo: 'De terceros (solo con su consentimiento)',
  },
];

const BROWSERS = [
  { name: 'Google Chrome', url: 'https://support.google.com/chrome/answer/95647?hl=es' },
  { name: 'Mozilla Firefox', url: 'https://support.mozilla.org/es/kb/Borrar%20cookies' },
  { name: 'Safari', url: 'https://support.apple.com/es-es/guide/safari/sfri11471/mac' },
  {
    name: 'Microsoft Edge',
    url: 'https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09',
  },
];

const ExternalLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-brand-secondary underline underline-offset-2 hover:text-brand-primary"
  >
    {children}
  </a>
);

export const PoliticaCookies: React.FC<LegalPageProps> = ({ onBack }) => (
  <LegalLayout onBack={onBack} title="Política de Cookies">
    <div className="text-sm md:text-base leading-relaxed text-brand-text">
      <p>
        En cumplimiento del artículo 22.2 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSICE), le informamos sobre las cookies que utiliza esta página web.
      </p>

      <H2>Responsable</H2>
      <p>
        {TITULAR} | CIF: {CIF} | Dir. Postal: {DOMICILIO} | E-mail: <EmailLink />
      </p>

      <H2>¿Qué son las cookies?</H2>
      <p>
        Las cookies son pequeños archivos que se descargan en su ordenador, teléfono o tableta al visitar una página web.
        Permiten, entre otras cosas, que la web funcione correctamente, recordar sus preferencias u obtener información
        sobre su navegación. A efectos de esta política, incluimos también tecnologías similares, como el almacenamiento
        local del navegador.
      </p>

      <H2>Tipos de cookies</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Según quién las gestiona:</strong> propias (las envía esta web) o de terceros (las envía otra entidad,
          por ejemplo, un servicio integrado en la web).
        </li>
        <li>
          <strong>Según su finalidad:</strong> técnicas (necesarias para que la web funcione), de preferencias o
          personalización, de análisis o medición, y publicitarias.
        </li>
        <li>
          <strong>Según su duración:</strong> de sesión (se borran al cerrar el navegador) o persistentes (permanecen un
          tiempo determinado).
        </li>
      </ul>

      <H2>Cookies que utiliza esta web</H2>
      <p>
        Esta web no utiliza cookies de análisis ni publicitarias propias. Solo usa las que se indican a continuación:
      </p>
      <div className="mt-4 overflow-x-auto rounded-lg border border-gray-100">
        <table className="w-full min-w-[560px] text-left text-xs md:text-sm">
          <thead className="bg-gray-50 text-brand-secondary">
            <tr>
              <th className="p-3 font-semibold">Cookie</th>
              <th className="p-3 font-semibold">Titular</th>
              <th className="p-3 font-semibold">Finalidad</th>
              <th className="p-3 font-semibold">Duración</th>
              <th className="p-3 font-semibold">Tipo</th>
            </tr>
          </thead>
          <tbody>
            {COOKIES.map((c) => (
              <tr key={c.nombre} className="border-t border-gray-100 align-top">
                <td className="p-3 font-medium break-words">{c.nombre}</td>
                <td className="p-3">{c.titular}</td>
                <td className="p-3">{c.finalidad}</td>
                <td className="p-3 whitespace-nowrap">{c.duracion}</td>
                <td className="p-3">{c.tipo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3">
        El mapa de Google Maps no se carga hasta que usted lo acepta. Si las rechaza, verá en su lugar un enlace para
        abrir la ubicación directamente en Google Maps. Las cookies de Google y su duración las decide Google y pueden
        cambiar; puede consultar su información en{' '}
        <ExternalLink href="https://policies.google.com/technologies/cookies?hl=es">
          policies.google.com/technologies/cookies
        </ExternalLink>{' '}
        y su política de privacidad en{' '}
        <ExternalLink href="https://policies.google.com/privacy?hl=es">policies.google.com/privacy</ExternalLink>.
      </p>

      <H2>Base legal y consentimiento</H2>
      <p>
        Las cookies técnicas se usan porque son necesarias para prestar el servicio que usted solicita al visitar la web,
        y no requieren consentimiento. Las cookies de terceros solo se instalan si usted las acepta en el aviso de cookies
        que aparece al entrar en la web. Rechazarlas no le impide navegar por la web ni usar el formulario de contacto.
      </p>

      <H2>Cómo aceptar, rechazar o retirar su consentimiento</H2>
      <p>
        Puede cambiar su elección o retirar su consentimiento en cualquier momento, con la misma facilidad con la que lo
        dio, desde el siguiente botón o desde el enlace «Configurar cookies» del pie de página:
      </p>
      <button
        type="button"
        onClick={openCookieSettings}
        className="mt-4 rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-[#849171]"
      >
        Configurar cookies
      </button>
      <p className="mt-4">
        También puede bloquear o eliminar las cookies desde la configuración de su navegador. Tenga en cuenta que, si
        bloquea todas las cookies, es posible que algunas partes de la web no funcionen correctamente:
      </p>
      <ul className="list-disc pl-6 mt-2 space-y-1">
        {BROWSERS.map((b) => (
          <li key={b.name}>
            <ExternalLink href={b.url}>{b.name}</ExternalLink>
          </li>
        ))}
      </ul>

      <H2>Transferencias internacionales</H2>
      <p>
        Si acepta las cookies de Google Maps, Google puede tratar sus datos fuera del Espacio Económico Europeo, en
        concreto en Estados Unidos. Google LLC está adherida al Marco de Privacidad de Datos UE-EE. UU. (EU-US Data
        Privacy Framework), reconocido por la Comisión Europea como garantía adecuada.
      </p>

      <H2>Sus derechos</H2>
      <p>
        Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad como se
        explica en nuestra Política de Privacidad, escribiendo a <EmailLink />. También puede presentar una reclamación
        ante la Agencia Española de Protección de Datos (
        <ExternalLink href="https://www.aepd.es">www.aepd.es</ExternalLink>).
      </p>

      <H2>Actualizaciones</H2>
      <p>
        Podemos modificar esta Política de Cookies si cambian los servicios que usa la web o la normativa. Si los cambios
        afectan a las cookies que requieren consentimiento, se lo volveremos a pedir.
      </p>
      <p className="mt-6 text-xs text-gray-500">Última actualización: diciembre de 2026.</p>
    </div>
  </LegalLayout>
);
