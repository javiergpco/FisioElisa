import React from 'react';
import { ArrowLeft } from 'lucide-react';

// Textos legales facilitados por la clienta (asesoría Grupo Dabo). No cambiar su redacción.

export const TITULAR = 'ELISA MORILLA FERNANDEZ';
export const CIF = '49564501F';
export const DOMICILIO = 'SAN FERNANDO (CADIZ), C.P. 11100, CALLE SANTA TERESA DE JESUS 7, PORTAL 1';
export const EMAIL = 'elisamorillafisio@gmail.com';

export const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-lg md:text-xl font-bold text-brand-secondary mt-8 mb-3">{children}</h2>
);

const AepdLink: React.FC<{ label: string }> = ({ label }) => (
  <a
    href="https://www.aepd.es"
    target="_blank"
    rel="noopener noreferrer"
    className="text-brand-secondary underline underline-offset-2 hover:text-brand-primary"
  >
    {label}
  </a>
);

export const EmailLink: React.FC = () => (
  <a
    href={`mailto:${EMAIL}`}
    className="text-brand-secondary underline underline-offset-2 hover:text-brand-primary break-all"
  >
    {EMAIL}
  </a>
);

/** Texto de la Política de Privacidad. Se usa en la página y en la ventana del formulario. */
export const PrivacyPolicyContent: React.FC = () => (
  <div className="text-sm md:text-base leading-relaxed text-brand-text">
    <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">Cláusula informativa</p>
    <p>
      La privacidad es de gran importancia para {TITULAR} y queremos mantener una actitud abierta y transparente al
      tratar sus datos personales. Por lo tanto, disponemos de una política que establece cómo se tratan y protegen sus
      datos personales.
    </p>

    <H2>¿Quién es el responsable del tratamiento de sus datos?</H2>
    <p>
      {TITULAR} | CIF: {CIF} | Dir. Postal: {DOMICILIO} | E-mail: <EmailLink />
    </p>

    <H2>¿Con qué finalidad tratamos sus datos personales?</H2>
    <p>
      En {TITULAR} tratamos la información que nos facilitan las personas interesadas con el fin de realizar la
      gestión administrativa, contable y fiscal de los servicios solicitados, así como enviar comunicaciones comerciales
      sobre nuestros productos y servicios, para cuyo consentimiento usted haya prestado.
    </p>

    <H2>¿Por cuánto tiempo conservaremos sus datos?</H2>
    <p>
      Los datos se conservarán mientras se mantenga la relación comercial, y en su caso, durante los años necesarios
      para cumplir con las obligaciones legales que resulte de aplicación.
    </p>

    <H2>¿Cuál es la legitimación para el tratamiento de sus datos?</H2>
    <p>Le indicamos la base legal para el tratamiento de sus datos:</p>
    <ul className="list-disc pl-6 mt-2 space-y-1">
      <li>Ejecución de un contrato: Prestación de los servicios solicitados</li>
      <li>Consentimiento del interesado: Envío de comunicaciones comerciales.</li>
    </ul>

    <H2>¿A qué destinatarios se comunicarán sus datos?</H2>
    <p>
      Únicamente se cederán sus datos a los terceros para los cuales hemos recabado debidamente su consentimiento, así
      como para dar cumplimiento a las obligaciones legales.
    </p>

    <H2>Transferencias de datos a terceros países</H2>
    <p>No están previstas transferencias de datos a terceros países.</p>

    <H2>¿Cuáles son sus derechos cuando nos facilita sus datos?</H2>
    <div className="space-y-3">
      <p>
        Cualquier persona tiene derecho a obtener confirmación sobre si en {TITULAR} estamos tratando datos personales
        que les conciernan, o no.
      </p>
      <p>
        Las personas interesadas tienen derecho a acceder a sus datos personales, así como a solicitar la rectificación
        de los datos inexactos o, en su caso, solicitar su supresión cuando, entre otros motivos, los datos ya no sea
        necesarios para los fines que fueron recogidos.
      </p>
      <p>
        En determinadas circunstancias, los interesados podrán solicitar la limitación del tratamiento de sus datos, en
        cuyo caso únicamente los conservaremos para el ejercicio o la defensa de reclamaciones.
      </p>
      <p>
        En determinadas circunstancias y por motivos relacionados con su situación particular, los interesados podrán
        oponerse al tratamiento de sus datos. En este caso, {TITULAR} dejará de tratar los datos, salvo por motivos
        legítimos imperiosos, o el ejercicio o la defensa de posibles reclamaciones.
      </p>
      <p>
        Podrá ejercitar materialmente sus derechos de la siguiente forma: dirigiéndose a la dirección de correo
        electrónico del responsable del tratamiento reseñado anteriormente adjuntando copia de su DNI o documento de
        identidad.
      </p>
      <p>
        Si ha otorgado su consentimiento para alguna finalidad concreta, tiene derecho a retirar el consentimiento
        otorgado en cualquier momento, sin que ello afecte a la licitud del tratamiento basado en el consentimiento previo
        a su retirada.
      </p>
      <p>
        En caso de que sienta vulnerados sus derechos en lo concerniente a la protección de sus datos personales,
        especialmente cuando no haya obtenido satisfacción en el ejercicio de sus derechos, puede presentar una
        reclamación ante la Autoridad de Control en materia de Protección de Datos competente a través de su sitio web:{' '}
        <AepdLink label="WWW.AEPD.ES" />
      </p>
    </div>

    <H2>¿Cómo hemos obtenido sus datos?</H2>
    <p>Los datos personales que tratamos en {TITULAR} han sido directamente proporcionados por el interesado.</p>
    <p className="mt-3">Las categorías de datos que se tratan son:</p>
    <ul className="list-disc pl-6 mt-2 space-y-1">
      <li>Datos identificativos</li>
      <li>Direcciones postales y electrónicas</li>
      <li>Información comercial</li>
    </ul>
  </div>
);

export interface LegalPageProps {
  onBack: () => void;
}

export const LegalLayout: React.FC<LegalPageProps & { title: string; subtitle?: string; children: React.ReactNode }> = ({
  onBack,
  title,
  subtitle,
  children,
}) => (
  <section className="pt-32 md:pt-40 pb-20">
    <div className="container mx-auto px-4 md:px-6 max-w-3xl">
      <button
        onClick={onBack}
        className="inline-flex items-center text-sm font-medium text-brand-primary hover:text-brand-secondary transition-colors mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Volver al Inicio
      </button>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-brand-secondary tracking-tight">{title}</h1>
        {subtitle && <p className="text-gray-500 mt-2">{subtitle}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  </section>
);

export const AvisoLegal: React.FC<LegalPageProps> = ({ onBack }) => (
  <LegalLayout onBack={onBack} title="Aviso Legal" subtitle="Recogida de datos en página web (LSSICE + LOPD)">
    <div className="text-sm md:text-base leading-relaxed text-brand-text space-y-4">
      <p>
        En cumplimiento del Reglamento General de Protección de Datos (UE) 2016/679 del Parlamento Europeo y del Consejo
        de 27 de abril de 2016 y la ley orgánica 3/2018 de 5 de diciembre de Protección de Datos Personales y de Garantía
        de los Derechos Digitales le informamos que los datos por Vd. proporcionados serán objeto de tratamiento por parte
        de {TITULAR} con CIF {CIF}, con domicilio en {DOMICILIO}, con la finalidad de prestarle el servicio solicitado y/o
        contratado, realizar la facturación del mismo.
      </p>
      <p>
        La base legal para el tratamiento de sus datos es la ejecución del servicio por usted contratado y/o solicitado.
        La oferta prospectiva de productos y servicios está basada en el consentimiento que se le solicita, sin que en
        ningún caso la retirada de este consentimiento condicione la ejecución del contrato.
      </p>
      <p>
        Los datos proporcionados se conservarán mientras se mantenga la relación comercial o durante los años necesarios
        para cumplir con las obligaciones legales. Los datos no se cederán a terceros salvo en los casos en que exista una
        obligación legal.
      </p>
      <p>
        Usted tiene derecho a obtener confirmación sobre si en {TITULAR} estamos tratando sus datos personales y por tanto
        tiene derecho a ejercer sus derechos de acceso, rectificación, limitación del tratamiento, portabilidad, oposición
        al tratamiento y supresión de sus datos mediante escrito dirigido a la dirección postal arriba mencionada o
        electrónica <EmailLink />, adjuntando copia del DNI en ambos casos, así como el derecho a presentar una reclamación
        ante la Autoridad de Control (<AepdLink label="aepd.es" />).
      </p>
      <p>
        Asimismo le solicitamos su autorización para ofrecerle productos y servicios relacionados con los solicitados,
        prestados y/o comercializados por nuestra entidad y poder de esa forma fidelizarle como cliente. Puede indicar si
        nos da o no esta autorización (Sí / No) al enviar el formulario de contacto.
      </p>
    </div>
  </LegalLayout>
);

export const PoliticaPrivacidad: React.FC<LegalPageProps> = ({ onBack }) => (
  <LegalLayout onBack={onBack} title="Política de Privacidad">
    <PrivacyPolicyContent />
  </LegalLayout>
);
