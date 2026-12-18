import type { Language } from './i18n';

export interface LegalTable {
  columns: string[];
  rows: string[][];
}

export interface LegalSection {
  title: string;
  body: string[];
  table?: LegalTable;
  bullets?: string[];
  after?: string[];
  action?: { label: string; href: string };
  links?: { label: string; href: string }[];
}

export interface LegalPageContent {
  eyebrow: string;
  title: string;
  intro: string;
  updatedLabel: string;
  updatedDate: string;
  sections: LegalSection[];
  ctaTitle: string;
  ctaDescription: string;
  primaryCta: string;
  primaryCtaHref?: string;
  secondaryCta: string;
  secondaryCtaHref?: string;
}

const UPDATED = { es: '28 de noviembre de 2026', en: 'November 28, 2026' } as const;

export const privacyContent: Record<Language, LegalPageContent> = {
  es: {
    eyebrow: 'Legal',
    title: 'Política de Privacidad',
    intro:
      'Esta política explica qué información trata Whagons Systems LLC (Whagons) en whagons.com y en la plataforma Whagons, quién la controla, dónde se guarda y qué servicios externos la reciben.',
    updatedLabel: 'Última actualización',
    updatedDate: UPDATED.es,
    sections: [
      {
        title: '1. Quién controla los datos',
        body: [
          'Las organizaciones que usan Whagons (nuestros clientes) controlan los datos que ellas y sus usuarios ponen en la plataforma: tareas, archivos, mensajes, fichas de personal, fichas de huéspedes, grabaciones de llamadas y todo lo demás que crean. Whagons trata esos datos en nombre del cliente y siguiendo sus instrucciones.',
          'Whagons es responsable de sus propios datos: las cuentas y la facturación de los clientes, lo que se envía desde whagons.com y los diagnósticos descritos en la sección 4.',
          'Si tu cuenta de Whagons te la dio tu empleador u otra organización, esa organización decide cómo se usan tus datos en la plataforma.',
        ],
      },
      {
        title: '2. Información de whagons.com',
        body: ['En el sitio web recibimos:'],
        bullets: [
          'Lo que envías en los formularios de demo, evaluación y diagnóstico, por ejemplo nombre, empresa u hotel, cargo, correo, teléfono si lo das, industria, tamaño del equipo, idioma y la campaña que te trajo si la hay, junto con la ciudad y el país desde donde te conectas. Te añadimos a nuestra lista de correo en Flodesk. Las solicitudes de demo y evaluación también nos envían un aviso interno por Resend.',
          'Preferencias guardadas en tu navegador: el idioma (una cookie), el tipo de enchufe que elegiste en la página de inicio y tus reacciones en el blog (almacenamiento local).',
          'Las direcciones IP y los datos de cada petición que nuestros proveedores de alojamiento y red necesitan para servir el sitio.',
        ],
      },
      {
        title: '3. Información de la plataforma',
        body: [
          'Lo que guarda la plataforma depende de los módulos que active cada cliente. Estas son las categorías:',
        ],
        bullets: [
          'Cuenta y perfil: nombre, correo, teléfono, foto, rol, equipos y datos de inicio de sesión.',
          'Trabajo: tareas, comentarios, archivos, fotos, documentos, formularios, aprobaciones, mensajes de chat y sus adjuntos.',
          'Ubicación en vivo: mientras un usuario comparte su ubicación, su posición precisa (latitud, longitud, precisión y rumbo) es visible para los compañeros con permiso para verla. Solo se guarda el último punto. Por defecto, compartir se reactiva al recargar la app; un administrador puede desactivar esa reactivación. Las alertas de emergencia usan las ubicaciones recientes.',
          'Ubicación al fichar: si la organización lo exige, la ubicación y los datos del dispositivo al marcar la entrada.',
          'Presencia: si un usuario está activo, inactivo o desconectado, según la actividad de teclado y ratón (inactivo tras 5 minutos), visible para toda la organización. Un administrador puede desactivar la presencia.',
          'Llamadas: las llamadas de Whagons Calling se graban y se transcriben, incluida la voz y las palabras de la otra persona. Quien llama confirma el consentimiento y la otra persona escucha un aviso de que la llamada se graba. En Relay, los administradores de la organización definen las reglas de grabación y aviso. También se guardan números de teléfono y contactos telefónicos.',
          'Voz y dictado: el audio dictado se convierte en texto. Los borradores de tareas por voz guardan su audio y transcripción durante 7 días. Advanced Voice guarda la transcripción de cada turno.',
          'Conversaciones con el asistente de IA: su contenido completo, visible solo para quien las escribió.',
          'Notificaciones push: el token del dispositivo y el título y el texto de cada notificación, que Google y Apple entregan de forma legible.',
          'Personal y RR. HH.: nombre legal, correo y teléfono personales, fecha de nacimiento, nacionalidad, domicilio, hasta 5 contactos de emergencia, estados como baja por enfermedad o por maternidad o paternidad, y motivos de ausencia escritos en texto libre.',
          'Reclutamiento: datos de contacto de candidatos, CV, respuestas, valoraciones y motivos de rechazo.',
          'Huéspedes de hotel: nombre, idioma, grupo de edad (que puede indicar que el huésped es un niño), si es VIP, y preferencias y notas en texto libre.',
          'Contactos de CRM.',
          'Formularios públicos: lo que escriben las personas que los envían, que pueden hacerlo sin cuenta.',
          'Registros de actividad: quién vio una tarea, escuchó una nota de voz, tocó una etiqueta NFC o confirmó la lectura de un documento (con su dirección IP).',
          'Facturación: el correo de facturación y el número de usuarios, gestionados con Stripe.',
          'Datos de los sistemas que el cliente decide conectar, como Microsoft 365, GitHub u Oracle OPERA Cloud.',
        ],
      },
      {
        title: '4. Diagnósticos',
        body: [
          'Informes de error. Cuando algo falla en la app, esta envía un informe automáticamente, incluidos los errores y avisos que escriben la app y sus librerías. El informe contiene el mensaje y la traza del error; la dirección de la página sin los valores de la consulta; los pasos previos al error, que pueden incluir el texto de un control que el usuario pulsó; datos del navegador y del dispositivo (navegador, sistema, idioma, zona horaria, tamaño de pantalla, memoria y conexión); un identificador de dispositivo y uno de sesión; y los identificadores de la organización, la cuenta y el miembro, con su rol. Antes de enviarlo se quitan del mensaje y de la traza los tokens, secretos y correos. Los informes se guardan en un almacén de errores central de Whagons y nuestros ingenieros los leen para corregir fallos. No hay un ajuste para desactivarlos.',
          'Reportes de fallos. Un usuario puede enviar un reporte de fallo. Contiene su descripción y la transcripción si la dictó; hasta 8 capturas o grabaciones de pantalla sin audio; la dirección de la página sin valores sensibles y los identificadores del espacio y la tarea; datos del navegador, la pantalla, la red y la memoria; identificadores del dispositivo y de la sesión de soporte; y los últimos 20 pasos en la interfaz y eventos de diagnóstico, que pueden incluir el texto de lo que pulsó. Se guarda en la base de datos de la organización y lo ven los usuarios con el rol System Admin.',
        ],
      },
      {
        title: '5. Inteligencia artificial',
        body: [
          'Las funciones de IA envían lo necesario para cada petición, por ejemplo la conversación, las tareas o registros implicados, nombres de miembros (o el correo si no hay nombre), adjuntos, audio de llamadas o texto dictado, a proveedores de modelos a través de OpenRouter.',
          'Exigimos retención cero de datos en cada petición a OpenRouter: los proveedores que la atienden no guardan los datos después de responder y no entrenan modelos con ellos.',
          'La excepción es la voz en vivo (dictado en vivo, Advanced Voice y transcripción en vivo), que se conecta directamente con OpenAI. No tiene retención cero; se rige por la política de datos de la API de OpenAI. La voz en vivo solo está disponible para organizaciones de Estados Unidos.',
          'Los proveedores de IA están en nuestra lista de subencargados.',
        ],
        links: [{ label: 'Subencargados', href: '/es/subprocessors' }],
      },
      {
        title: '6. Acceso del personal de Whagons',
        body: [
          'Para dar soporte, ingenieros autorizados de Whagons pueden entrar en la organización de un cliente y actuar como uno de sus usuarios. Solo pueden hacerlo los ingenieros de una lista aprobada. Hoy no se pide a la organización que apruebe cada acceso y estos accesos no quedan en un registro que la organización pueda ver.',
        ],
      },
      {
        title: '7. Con quién compartimos información',
        body: ['No vendemos información personal ni la compartimos para publicidad. La compartimos solo:'],
        bullets: [
          'Con los subencargados de nuestra lista, para prestar el servicio.',
          'Con los sistemas que el cliente decide conectar.',
          'Cuando lo exija la ley o un proceso legal válido.',
          'En una reorganización, fusión, adquisición o venta de activos, con las salvaguardas aplicables.',
        ],
        links: [{ label: 'Subencargados', href: '/es/subprocessors' }],
      },
      {
        title: '8. Dónde se guardan los datos',
        bullets: [
          'Los servidores de la plataforma están en DigitalOcean, en Nueva York (Estados Unidos). Cada organización tiene su propia base de datos.',
          'Los archivos se guardan en un almacenamiento privado de Cloudflare R2, que elige la región automáticamente.',
          'Mientras terminamos de mover nuestra infraestructura, mantenemos un entorno de recuperación en Hetzner, en Finlandia, que puede contener copias de los datos de la plataforma.',
          'Los subencargados pueden tratar datos en los lugares indicados en su lista.',
        ],
        body: [],
      },
      {
        title: '9. Transferencias internacionales',
        body: [
          'Las bases de datos de la plataforma están en Estados Unidos, los archivos están en Cloudflare R2 (que elige la región automáticamente) y una copia de recuperación puede estar en Finlandia. Si tu organización lo necesita, ofrecemos un acuerdo de tratamiento de datos (DPA) con las cláusulas contractuales tipo. Pídelo en hello@whagons.com.',
        ],
      },
      {
        title: '10. Seguridad y retención',
        body: [
          'Los controles de seguridad actuales están en nuestra Política de Seguridad. Cuánto tiempo guardamos cada tipo de dato, y cómo se elimina, está en nuestra Política de Retención de Datos.',
        ],
        links: [
          { label: 'Política de Seguridad', href: '/es/security' },
          { label: 'Política de Retención de Datos', href: '/es/data-retention' },
        ],
      },
      {
        title: '11. Tus derechos',
        body: [
          'Para datos de la plataforma, dirígete a la organización que te dio acceso: ella controla esos datos y nosotros la ayudamos a responder. Si nos escribes sobre datos de la plataforma, pasaremos tu solicitud a esa organización.',
          'Para los datos que controla Whagons (sitio web, cuentas, facturación y diagnósticos), escríbenos a hello@whagons.com. Según dónde vivas, puedes tener derecho a acceder a tus datos, corregirlos, eliminarlos u oponerte a su tratamiento. Verificaremos tu identidad antes de actuar. Si te diste de alta en nuestra lista de correo, puedes darte de baja en cualquier momento.',
        ],
        links: [{ label: 'Cómo eliminar tu cuenta', href: '/es/delete-account' }],
      },
      {
        title: '12. Menores de edad',
        body: [
          'Whagons no está dirigido a menores y no recopilamos a sabiendas datos de menores para nuestros propios fines. Los clientes, por ejemplo hoteles, pueden guardar fichas de huéspedes que incluyen a menores. Esos datos son del cliente, que responde por ellos.',
        ],
      },
      {
        title: '13. Cookies y almacenamiento del navegador',
        body: [
          'whagons.com y la plataforma usan cookies y almacenamiento del navegador solo para funcionar: mantener la sesión, recordar el idioma y los ajustes, tener los datos disponibles sin conexión, guardar el identificador de dispositivo de los informes de error y retener esos informes mientras no hay conexión.',
          'No usamos rastreadores de publicidad ni herramientas de analítica que te sigan entre sitios. La página de inicio de sesión de cada organización carga Cloudflare Web Analytics, que cuenta visitas sin cookies ni almacenamiento en el navegador.',
        ],
      },
      {
        title: '14. Cambios a esta política',
        body: [
          'Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha.',
        ],
      },
      {
        title: '15. Contacto',
        body: [
          'Whagons Systems LLC es una sociedad de responsabilidad limitada de California. Para preguntas sobre esta política, escríbenos a hello@whagons.com.',
        ],
      },
    ],
    ctaTitle: '¿Necesitas aclarar algo antes de avanzar?',
    ctaDescription:
      'Podemos responder preguntas sobre privacidad, seguridad, implementación y cómo Whagons encaja en tu operación.',
    primaryCta: 'Solicitar demo',
    secondaryCta: 'Escribir a Whagons',
  },
  en: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    intro:
      'This policy explains what information Whagons Systems LLC (Whagons, we) handles on whagons.com and in the Whagons platform, who controls it, where it is stored and which outside services receive it.',
    updatedLabel: 'Last updated',
    updatedDate: UPDATED.en,
    sections: [
      {
        title: '1. Who controls the data',
        body: [
          'Organizations that use Whagons (our customers) control the data they and their users put into the platform: tasks, files, messages, people records, guest records, call recordings and everything else they create. Whagons processes that data on the customer’s behalf and on its instructions.',
          'Whagons is responsible for its own data: customer accounts and billing, what is sent through whagons.com, and the diagnostics described in section 4.',
          'If your employer or another organization gave you a Whagons account, that organization decides how your data in the platform is used.',
        ],
      },
      {
        title: '2. Information from whagons.com',
        body: ['On the website we receive:'],
        bullets: [
          'What you send in the demo, evaluation and scan request forms, such as name, company or hotel, role, email, phone if you give one, industry, team size, language and the campaign that brought you if any, along with the city and country you connect from. We add you to our email list in Flodesk. Demo and evaluation requests also send us an internal notification through Resend.',
          'Preferences kept in your browser: your language (a cookie), the plug type you chose on the home page and your reactions on blog posts (local storage).',
          'IP addresses and request details that our hosting and network providers need to serve the site.',
        ],
      },
      {
        title: '3. Information in the platform',
        body: ['What the platform holds depends on the modules each customer turns on. These are the categories:'],
        bullets: [
          'Account and profile: name, email, phone, photo, role, teams and sign-in details.',
          'Work: tasks, comments, files, photos, documents, forms, approvals, chat messages and their attachments.',
          'Live location: while a user shares their location, their precise position (latitude, longitude, accuracy and heading) is visible to colleagues with permission to see it. Only the latest point is kept. By default, sharing turns back on when the app reloads; an admin can switch that off. Emergency alerts use recent locations.',
          'Clock-in location: if the organization requires it, the location and device details recorded when someone clocks in.',
          'Presence: whether a user is active, idle or offline, based on keyboard and mouse activity (idle after 5 minutes), visible to the whole organization. An admin can turn presence off.',
          'Calls: calls made with Whagons Calling are recorded and transcribed, including the other party’s voice and words. The caller confirms consent and the other party hears a notice that the call is recorded. In Relay, the organization’s admins set the recording and notice rules. Phone numbers and phone contacts are stored too.',
          'Voice and dictation: dictated audio is turned into text. Voice task drafts keep their audio and transcript for 7 days. Advanced Voice keeps a transcript of each turn.',
          'AI assistant conversations: their full content, visible only to the person who wrote them.',
          'Push notifications: the device token, and each notification’s title and text, which Google and Apple deliver in readable form.',
          'People and HR: legal name, personal email and phone, date of birth, nationality, home address, up to 5 emergency contacts, statuses such as sick or parental leave, and free-text reasons for time off.',
          'Recruiting: candidates’ contact details, CVs, answers, ratings and rejection reasons.',
          'Hotel guests: name, language, age group (which can mark a guest as a child), VIP status, and free-text preferences and notes.',
          'CRM contacts.',
          'Public forms: whatever submitters enter. They can submit without an account.',
          'Activity logs: who viewed a task, listened to a voice memo, tapped an NFC tag or acknowledged a document (with their IP address).',
          'Billing: the billing email and seat count, handled with Stripe.',
          'Data from systems the customer chooses to connect, such as Microsoft 365, GitHub or Oracle OPERA Cloud.',
        ],
      },
      {
        title: '4. Diagnostics',
        body: [
          'Error reports. When something fails in the app, it sends a report automatically, including errors and warnings written by the app and its libraries. A report contains the error message and stack trace; the page address without query values; the steps before the error, which can include the text of a control the user clicked; browser and device details (browser, operating system, language, time zone, screen size, memory and connection); a device ID and a session ID; and the organization, account and member IDs and role. Tokens, secrets and email addresses are removed from the message and stack trace before it is sent. Reports are kept in a central Whagons error store, and our engineers read them to fix problems. There is no setting to turn them off.',
          'Bug reports. A user can send a bug report. It contains their description and, if they dictated it, the transcript; up to 8 screenshots or silent screen recordings; the page address with sensitive values removed and the workspace and task IDs; browser, screen, network and memory details; device and support session IDs; and the last 20 interface steps and diagnostic events, which can include the text of what they clicked. It is stored in the organization’s database and seen by users with the System Admin role.',
        ],
      },
      {
        title: '5. Artificial intelligence',
        body: [
          'AI features send what each request needs, such as the conversation, the tasks or records involved, member names (or email if there is no name), attachments, call audio or dictated text, to model providers through OpenRouter.',
          'We require zero data retention on every OpenRouter request: the providers that handle it do not keep the data after responding and do not train models on it.',
          'The exception is live voice (live dictation, Advanced Voice and live transcription), which connects to OpenAI directly. It is not covered by zero data retention; OpenAI’s API data policy applies. Live voice is available only to organizations in the United States.',
          'The AI providers are listed on our subprocessors page.',
        ],
        links: [{ label: 'Subprocessors', href: '/en/subprocessors' }],
      },
      {
        title: '6. Whagons staff access',
        body: [
          'To provide support, authorized Whagons engineers can open a customer’s organization and act as one of its users. Only engineers on an approved list can do this. Today the organization is not asked to approve each visit, and visits are not recorded in a log the organization can see.',
        ],
      },
      {
        title: '7. Who we share information with',
        body: ['We do not sell personal information or share it for advertising. We share it only:'],
        bullets: [
          'With the subprocessors on our list, to provide the service.',
          'With systems the customer chooses to connect.',
          'When the law or valid legal process requires it.',
          'In a reorganization, merger, acquisition or sale of assets, with the applicable safeguards.',
        ],
        links: [{ label: 'Subprocessors', href: '/en/subprocessors' }],
      },
      {
        title: '8. Where data is stored',
        body: [],
        bullets: [
          'Platform servers run at DigitalOcean in New York, United States. Each organization has its own database.',
          'Files are kept in private Cloudflare R2 storage, which chooses the region automatically.',
          'While we finish moving our infrastructure, we keep a recovery environment at Hetzner in Finland, which can hold copies of platform data.',
          'Subprocessors may process data in the locations shown on their list.',
        ],
      },
      {
        title: '9. International transfers',
        body: [
          'Platform databases are in the United States, files are in Cloudflare R2 (which chooses the region automatically), and a recovery copy can be in Finland. If your organization needs one, we offer a data processing agreement (DPA) that includes the standard contractual clauses. Ask at hello@whagons.com.',
        ],
      },
      {
        title: '10. Security and retention',
        body: [
          'Our current security controls are on our Security Policy page. How long we keep each kind of data, and how it is deleted, is on our Data Retention Policy page.',
        ],
        links: [
          { label: 'Security Policy', href: '/en/security' },
          { label: 'Data Retention Policy', href: '/en/data-retention' },
        ],
      },
      {
        title: '11. Your rights',
        body: [
          'For platform data, contact the organization that gave you access: it controls that data, and we help it respond. If you write to us about platform data, we will pass your request to that organization.',
          'For data Whagons controls (website, accounts, billing and diagnostics), write to hello@whagons.com. Depending on where you live, you may have the right to access, correct or delete your data, or to object to how it is used. We will verify your identity before acting. If you joined our email list, you can unsubscribe at any time.',
        ],
        links: [{ label: 'How to delete your account', href: '/en/delete-account' }],
      },
      {
        title: '12. Children',
        body: [
          'Whagons is not directed at children, and we do not knowingly collect children’s data for our own purposes. Customers such as hotels may store guest records that include minors. That data belongs to the customer, which is responsible for it.',
        ],
      },
      {
        title: '13. Cookies and browser storage',
        body: [
          'whagons.com and the platform use cookies and browser storage only to work: keeping you signed in, remembering your language and settings, keeping data available offline, storing the device ID used in error reports, and holding those reports while you are offline.',
          'We use no advertising trackers and no analytics tools that follow you across sites. Each organization’s sign-in page loads Cloudflare Web Analytics, which counts visits without cookies or browser storage.',
        ],
      },
      {
        title: '14. Changes to this policy',
        body: ['If we change this policy, we will post the new version on this page with its date.'],
      },
      {
        title: '15. Contact',
        body: [
          'Whagons Systems LLC is a California limited liability company. For questions about this policy, write to hello@whagons.com.',
        ],
      },
    ],
    ctaTitle: 'Need clarity before moving forward?',
    ctaDescription:
      'We can answer questions about privacy, security, implementation, and how Whagons fits your operation.',
    primaryCta: 'Request a demo',
    secondaryCta: 'Email Whagons',
  },
};

export const subprocessorsContent: Record<Language, LegalPageContent> = {
  es: {
    eyebrow: 'Legal',
    title: 'Subencargados del tratamiento',
    intro:
      'Proveedores que tratan datos personales por cuenta de Whagons (subencargados del tratamiento): qué hace cada uno, qué datos recibe y dónde está.',
    updatedLabel: 'Última actualización',
    updatedDate: UPDATED.es,
    sections: [
      {
        title: '1. Subencargados de la plataforma',
        body: [],
        table: {
          columns: ['Proveedor', 'Para qué', 'Datos que recibe', 'Ubicación'],
          rows: [
            ['DigitalOcean', 'Servidores y bases de datos de la plataforma', 'Todos los datos de la plataforma', 'Estados Unidos (Nueva York)'],
            ['Hetzner', 'Entorno de recuperación mientras terminamos de mover la infraestructura', 'Copias de los datos de la plataforma para recuperación', 'Finlandia'],
            ['Cloudflare', 'Red, TLS, DNS, almacenamiento de archivos (R2), audio y video de las llamadas dentro de la app (Cloudflare Realtime y relés TURN) y conteo de visitas en las páginas de inicio de sesión', 'Tráfico hacia Whagons, los archivos subidos, el audio y el video de las llamadas dentro de la app y las visitas a esas páginas, sin cookies', 'Red global; R2 elige la región automáticamente'],
            ['Google Firebase (Identity Platform)', 'Inicio de sesión', 'Correo, nombre, credenciales o proveedor de inicio de sesión y eventos de sesión', 'Estados Unidos'],
            ['Google Firebase Cloud Messaging', 'Notificaciones push en Android y web', 'Título y texto de la notificación, legibles, y el token del dispositivo', 'Red global de Google'],
            ['Apple Push Notification service', 'Notificaciones push en iPhone', 'Título y texto de la notificación, legibles, y el token del dispositivo', 'Red global de Apple'],
            ['OpenRouter', 'Envía las peticiones de IA a los proveedores de modelos, con retención cero de datos', 'Conversaciones, tareas, registros de espacios y de CRM, nombres de miembros (o el correo si no hay nombre), adjuntos, audio de llamadas y texto dictado', 'Estados Unidos; el proveedor que atiende cada petición puede estar en otro país'],
            ['OpenAI (directo)', 'Voz en vivo: dictado en vivo, Advanced Voice y transcripción en vivo. Solo organizaciones de Estados Unidos', 'Audio en vivo y su transcripción', 'Estados Unidos'],
            ['Telnyx', 'Telefonía para Calling y Relay', 'Números de teléfono, audio y grabaciones de llamadas. Telnyx borra su copia de la grabación cuando pasa al almacenamiento de Whagons', 'Estados Unidos'],
            ['Resend', 'Envío de correo: invitaciones, correos de flujos de trabajo, reportes programados y avisos de los formularios del sitio', 'Destinatario, contenido y adjuntos del correo', 'Estados Unidos'],
            ['Stripe', 'Facturación', 'Correo de facturación, número de usuarios y los datos de pago que se introducen en Stripe', 'Estados Unidos'],
            ['scrape.do', 'Búsqueda y lectura de páginas web, incluidas páginas de búsqueda de Google Maps, para la investigación de empresas y la investigación profunda', 'Consultas de búsqueda y direcciones de las páginas que hay que leer', 'Estados Unidos'],
            ['Wikimedia Commons', 'Búsqueda de imágenes para los documentos y presentaciones que crea el asistente', 'Las palabras de búsqueda', 'Estados Unidos'],
          ],
        },
        after: [
          'OpenRouter envía cada petición a un proveedor que aloja el modelo elegido y acepta retención cero. Los modelos en uso son de OpenAI, Anthropic, Google, DeepSeek, Moonshot AI y Z.ai, además de Deepgram y Whisper para transcribir y modelos alojados en Fireworks.',
        ],
      },
      {
        title: '2. Servicios del sitio web',
        body: [],
        table: {
          columns: ['Proveedor', 'Para qué', 'Datos que recibe', 'Ubicación'],
          rows: [
            ['Flodesk', 'Nuestra lista de correo para solicitudes de demo y evaluación', 'Los campos del formulario', 'Estados Unidos'],
            ['Resend', 'Aviso interno de cada solicitud', 'Los campos del formulario', 'Estados Unidos'],
            ['ipwho.is', 'Obtener la ciudad y el país de una solicitud cuando la red no los indica', 'Dirección IP', 'Sin confirmar'],
          ],
        },
      },
      {
        title: '3. Integraciones que elige el cliente',
        body: [
          'No son subencargados nuestros. El cliente decide conectarlas y los datos les llegan bajo el acuerdo del cliente con ese proveedor:',
        ],
        bullets: [
          'Microsoft 365 y Microsoft Entra ID.',
          'GitHub.',
          'Oracle OPERA Cloud.',
          'Webhooks hacia las direcciones que elige el cliente.',
        ],
      },
      {
        title: '4. Recursos que carga el navegador',
        body: [
          'Al usar la app, el navegador descarga algunos archivos directamente de estos servicios, que reciben tu dirección IP y los datos de tu navegador:',
        ],
        bullets: [
          'Google Maps, para los mapas y sus teselas en los mapas de propiedades.',
          'Open-Meteo, para el clima de la pantalla de inicio. El navegador envía coordenadas aproximadas.',
          'Google Fonts, solo cuando la organización elige una fuente opcional.',
          'jsDelivr, para imágenes de emoji y datos de iconos.',
          'Unsplash y Pexels, para imágenes de fondo.',
          'DiceBear, para imágenes de avatar en los ajustes.',
          'unpkg, como respaldo para cargar el motor de animaciones.',
          'Online Web Fonts, para una fuente decorativa de un tema.',
          'YouTube o Vimeo, cuando una lección de capacitación enlaza un video alojado allí.',
        ],
      },
      {
        title: '5. Lo que operamos nosotros',
        body: [
          'LiveKit (parte del audio de las llamadas dentro de la app) y nuestro procesador de video, que elimina la ubicación GPS de los videos, funcionan en nuestros propios servidores. El filtro de ruido Krisp funciona en tu navegador. Ninguno es un tercero.',
        ],
      },
      {
        title: '6. Cambios',
        body: [
          'Actualizamos esta página antes de que un nuevo subencargado empiece a recibir datos. Para preguntas, escríbenos a hello@whagons.com.',
        ],
        links: [{ label: 'Política de Privacidad', href: '/es/privacy' }],
      },
    ],
    ctaTitle: '¿Necesitas un DPA?',
    ctaDescription: 'Te enviamos nuestro acuerdo de tratamiento de datos con las cláusulas contractuales tipo.',
    primaryCta: 'Solicitar demo',
    secondaryCta: 'Escribir a Whagons',
  },
  en: {
    eyebrow: 'Legal',
    title: 'Subprocessors',
    intro: 'The outside services that receive data so Whagons can work: what each one does, what data it receives and where it is.',
    updatedLabel: 'Last updated',
    updatedDate: UPDATED.en,
    sections: [
      {
        title: '1. Platform subprocessors',
        body: [],
        table: {
          columns: ['Vendor', 'Purpose', 'Data it receives', 'Location'],
          rows: [
            ['DigitalOcean', 'Platform servers and databases', 'All platform data', 'United States (New York)'],
            ['Hetzner', 'Recovery environment while we finish moving our infrastructure', 'Copies of platform data kept for recovery', 'Finland'],
            ['Cloudflare', 'Network, TLS, DNS, file storage (R2), audio and video for in-app calls (Cloudflare Realtime and TURN relays), and visit counts on sign-in pages', 'Traffic to Whagons, uploaded files, in-app call audio and video, and visits to those pages without cookies', 'Global network; R2 chooses the region automatically'],
            ['Google Firebase (Identity Platform)', 'Sign-in', 'Email, name, password or sign-in provider details, and sign-in events', 'United States'],
            ['Google Firebase Cloud Messaging', 'Push notifications on Android and the web', 'Notification title and text in readable form, and the device token', 'Google’s global network'],
            ['Apple Push Notification service', 'Push notifications on iPhone', 'Notification title and text in readable form, and the device token', 'Apple’s global network'],
            ['OpenRouter', 'Sends AI requests to model providers, with zero data retention', 'Conversations, tasks, workspace and CRM records, member names (or email if there is no name), attachments, call audio and dictated text', 'United States; the provider that handles a request may be in another country'],
            ['OpenAI (direct)', 'Live voice: live dictation, Advanced Voice and live transcription. US organizations only', 'Live audio and its transcript', 'United States'],
            ['Telnyx', 'Phone calls for Calling and Relay', 'Phone numbers, call audio and recordings. Telnyx’s copy of a recording is deleted once it reaches Whagons storage', 'United States'],
            ['Resend', 'Email delivery: invitations, workflow emails, scheduled reports and website form notifications', 'Recipient, email content and attachments', 'United States'],
            ['Stripe', 'Billing', 'Billing email, seat count, and the payment details entered in Stripe', 'United States'],
            ['scrape.do', 'Web search and page reading, including Google Maps search pages, for company research and deep research', 'Search queries and the addresses of pages to read', 'United States'],
            ['Wikimedia Commons', 'Image search for documents and slides the assistant creates', 'The search words', 'United States'],
          ],
        },
        after: [
          'OpenRouter sends each request to a provider that hosts the chosen model and accepts zero data retention. The models in use come from OpenAI, Anthropic, Google, DeepSeek, Moonshot AI and Z.ai, plus Deepgram and Whisper for transcription and models hosted on Fireworks.',
        ],
      },
      {
        title: '2. Website services',
        body: [],
        table: {
          columns: ['Vendor', 'Purpose', 'Data it receives', 'Location'],
          rows: [
            ['Flodesk', 'Our email list for demo and evaluation requests', 'The form fields', 'United States'],
            ['Resend', 'Internal notification of each request', 'The form fields', 'United States'],
            ['ipwho.is', 'Finds the city and country of a request when the network does not provide them', 'IP address', 'Not confirmed'],
          ],
        },
      },
      {
        title: '3. Integrations the customer chooses',
        body: [
          'These are not our subprocessors. The customer chooses to connect them, and data reaches them under the customer’s own agreement with that provider:',
        ],
        bullets: ['Microsoft 365 and Microsoft Entra ID.', 'GitHub.', 'Oracle OPERA Cloud.', 'Webhooks to addresses the customer chooses.'],
      },
      {
        title: '4. Resources your browser loads',
        body: [
          'When you use the app, your browser downloads some files directly from these services, which receive your IP address and browser details:',
        ],
        bullets: [
          'Google Maps, for maps and map tiles on property maps.',
          'Open-Meteo, for the weather on the Home screen. The browser sends approximate coordinates.',
          'Google Fonts, only when the organization picks an optional font.',
          'jsDelivr, for emoji images and icon data.',
          'Unsplash and Pexels, for background images.',
          'DiceBear, for avatar images in settings.',
          'unpkg, as a fallback source for the animation renderer.',
          'Online Web Fonts, for one theme’s decorative font.',
          'YouTube or Vimeo, when a training lesson links a video hosted there.',
        ],
      },
      {
        title: '5. What we run ourselves',
        body: [
          'LiveKit (part of the audio for in-app calls) and our media worker, which strips GPS location from videos, run on our own servers. The Krisp noise filter runs in your browser. None of them is a third party.',
        ],
      },
      {
        title: '6. Changes',
        body: [
          'We update this page before a new subprocessor starts receiving data. For questions, write to hello@whagons.com.',
        ],
        links: [{ label: 'Privacy Policy', href: '/en/privacy' }],
      },
    ],
    ctaTitle: 'Need a DPA?',
    ctaDescription: 'We will send you our data processing agreement with the standard contractual clauses.',
    primaryCta: 'Request a demo',
    secondaryCta: 'Email Whagons',
  },
};

export const termsContent: Record<Language, LegalPageContent> = {
  es: {
    eyebrow: 'Legal',
    title: 'Términos y Condiciones',
    intro:
      'Estos Términos y Condiciones regulan el acceso y uso del sitio web de Whagons y de la plataforma Whagons que ofrece Whagons Systems LLC. Al acceder al sitio, solicitar información comercial o utilizar los servicios, aceptas estos términos en nombre propio o de la organización que representas.',
    updatedLabel: 'Última actualización',
    updatedDate: UPDATED.es,
    sections: [
      {
        title: '1. Quiénes somos',
        body: [
          'Whagons Systems LLC es una sociedad de responsabilidad limitada de California. Ofrece software de gestión operativa para organizaciones que necesitan control, automatización y visibilidad sobre sus operaciones. La plataforma puede incluir módulos de tareas, planes de trabajo, documentación, analítica, formularios, aprobaciones, integraciones y funciones asistidas por inteligencia artificial.',
        ],
      },
      {
        title: '2. Elegibilidad y autoridad',
        body: [
          'Debes tener capacidad legal para aceptar estos términos. Si usas Whagons en nombre de una empresa u otra entidad, declaras que tienes autoridad para obligar a esa organización a cumplir estos términos.',
        ],
      },
      {
        title: '3. Uso permitido',
        body: ['Puedes usar el sitio y la plataforma únicamente para fines comerciales legítimos y conforme a la ley aplicable. Aceptas no:'],
        bullets: [
          'Usar Whagons para actividades ilícitas, fraudulentas, engañosas o que infrinjan derechos de terceros.',
          'Intentar obtener acceso no autorizado a sistemas, cuentas, datos o redes.',
          'Interferir con la seguridad, estabilidad, integridad o rendimiento del servicio.',
          'Subir código malicioso, contenido dañino o información que no tengas derecho a procesar.',
          'Copiar, revender, sublicenciar, descompilar o explotar comercialmente la plataforma salvo autorización escrita de Whagons.',
        ],
      },
      {
        title: '4. Cuentas y responsabilidades de la organización',
        body: [
          'Eres responsable de la actividad realizada desde tus cuentas, de mantener la confidencialidad de credenciales, de asignar permisos apropiados y de asegurar que tus usuarios finales cumplan estos términos y las políticas internas de tu organización.',
          'La organización cliente también es responsable de la exactitud, legalidad y legitimidad de los datos que carga o procesa en Whagons.',
        ],
      },
      {
        title: '5. Consentimientos y avisos',
        body: ['El cliente es responsable de cumplir las leyes que se aplican a su uso de Whagons. En particular:'],
        bullets: [
          'Obtener el consentimiento que exija la ley para grabar llamadas. Algunos estados de EE. UU. y muchos países exigen el consentimiento de todas las partes, y en Relay el cliente define sus propias reglas de grabación y aviso.',
          'Informar a sus empleados sobre la ubicación en vivo, la ubicación al fichar, la presencia y cualquier otro seguimiento que active.',
          'Dar los avisos de privacidad necesarios a los huéspedes, a los candidatos y a quienes envían sus formularios públicos.',
        ],
      },
      {
        title: '6. Datos del cliente y propiedad intelectual',
        body: [
          'Salvo que se indique lo contrario por escrito, tú o tu organización conservan los derechos sobre los datos, documentos, formularios, registros y demás contenido cargado a Whagons.',
          'Whagons puede tratar los datos del cliente, incluidos los diagnósticos sobre su uso del servicio, solo para prestar, proteger y dar soporte al servicio.',
          'Whagons conserva todos los derechos sobre la plataforma, su diseño, marca, software, documentación, modelos, metodologías, mejoras y trabajos derivados. Los datos del cliente no forman parte de esos trabajos derivados. Estos términos no transfieren propiedad intelectual de Whagons al cliente.',
        ],
        links: [{ label: 'Política de Privacidad', href: '/es/privacy' }],
      },
      {
        title: '7. Licencia de uso',
        body: [
          'Sujeto al cumplimiento de estos términos y de cualquier orden comercial aplicable, Whagons te concede una licencia limitada, no exclusiva, no transferible y revocable para acceder y usar el servicio durante la vigencia contratada.',
        ],
      },
      {
        title: '8. Funciones de inteligencia artificial, automatización e integraciones',
        body: [
          'Whagons puede ofrecer recomendaciones, resúmenes, automatizaciones, asistentes conversacionales e integraciones con terceros. Estas funciones buscan apoyar la operación, pero no sustituyen criterio humano, revisión administrativa ni validación interna del cliente.',
          'Eres responsable de revisar decisiones, aprobaciones, comunicaciones automatizadas y resultados operativos antes de ejecutarlos en contextos sensibles, regulatorios, de seguridad, laborales o contractuales.',
          'Los proveedores de IA que tratan las peticiones, y cómo tratan los datos, están en nuestra página de subencargados.',
        ],
        links: [{ label: 'Subencargados', href: '/es/subprocessors' }],
      },
      {
        title: '9. Tarifas y condiciones comerciales',
        body: [
          'Los precios, alcances, límites de uso, periodos de servicio, impuestos, condiciones de facturación y cualquier compromiso específico se regirán por la propuesta, cotización, orden de servicio o contrato comercial aplicable entre Whagons y el cliente.',
          'Si no existe un acuerdo comercial separado, Whagons podrá suspender o limitar el acceso a servicios de pago hasta que las condiciones económicas hayan sido aceptadas por ambas partes.',
        ],
      },
      {
        title: '10. Disponibilidad, cambios y funciones beta',
        body: [
          'Whagons puede actualizar, mejorar, modificar o descontinuar características del sitio o de la plataforma de forma periódica. Aunque buscamos continuidad razonable, no garantizamos que el servicio sea ininterrumpido, libre de errores o adecuado para todos los casos de uso.',
          'Las funciones beta, piloto o experimentales pueden ofrecerse “tal cual”, con soporte limitado y cambios frecuentes.',
        ],
      },
      {
        title: '11. Servicios de terceros',
        body: [
          'El servicio puede interoperar con herramientas de terceros, incluyendo proveedores de autenticación, mensajería, formularios, infraestructura o automatización. El uso de esos servicios puede estar sujeto a sus propios términos y políticas.',
          'Whagons no es responsable por fallas, cambios o indisponibilidad originados exclusivamente en servicios de terceros fuera de su control razonable.',
        ],
      },
      {
        title: '12. Confidencialidad y seguridad',
        body: [
          'Cada parte deberá proteger la información confidencial de la otra con un nivel de cuidado razonable y utilizarla solo para los fines permitidos por la relación comercial o por estos términos.',
          'Nada de lo anterior obliga a una parte a proteger información que sea pública sin incumplimiento, que ya conociera legítimamente, que reciba legalmente de un tercero o que deba divulgar por requerimiento legal.',
        ],
      },
      {
        title: '13. Terminación',
        body: [
          'Podemos suspender o terminar el acceso al sitio o a la plataforma si existe incumplimiento material, uso indebido, riesgo de seguridad, falta de pago o requerimiento legal. Tú también puedes dejar de usar el servicio en cualquier momento, sujeto a cualquier compromiso comercial vigente.',
          'Tras la terminación, las disposiciones que por su naturaleza deban sobrevivir continuarán vigentes, incluyendo propiedad intelectual, limitaciones de responsabilidad, confidencialidad y obligaciones de pago pendientes.',
        ],
      },
      {
        title: '14. Exclusión de garantías',
        body: [
          'En la medida permitida por la ley, el sitio y la plataforma se proporcionan “tal cual” y “según disponibilidad”. Whagons no otorga garantías explícitas o implícitas sobre comerciabilidad, adecuación para un propósito particular, no infracción, exactitud de resultados o disponibilidad continua.',
        ],
      },
      {
        title: '15. Limitación de responsabilidad',
        body: [
          'En la medida permitida por la ley aplicable, Whagons no será responsable por daños indirectos, incidentales, especiales, punitivos o consecuenciales, ni por pérdida de ingresos, utilidades, datos, reputación o interrupción del negocio derivada del uso o imposibilidad de uso del servicio.',
          'La responsabilidad total agregada de Whagons relacionada con el servicio se limitará al monto efectivamente pagado por el cliente a Whagons durante los doce meses previos al evento que dio origen al reclamo, o, si no hubo pagos, a cien dólares estadounidenses (USD 100).',
        ],
      },
      {
        title: '16. Ley aplicable y resolución de disputas',
        body: [
          'Salvo que un acuerdo comercial escrito disponga otra cosa, estos términos se regirán por las leyes de Costa Rica, sin considerar sus principios sobre conflicto de leyes.',
          'Las partes procurarán resolver cualquier disputa de buena fe. Si no fuera posible, la controversia se someterá a los tribunales competentes de Costa Rica, salvo pacto escrito en contrario.',
        ],
      },
      {
        title: '17. Cambios a estos términos',
        body: [
          'Podemos actualizar estos términos de vez en cuando. La versión vigente se publicará en esta página con su fecha de actualización. El uso continuado del sitio o de la plataforma después de un cambio material constituye aceptación de los términos actualizados.',
        ],
      },
      {
        title: '18. Contacto',
        body: ['Si tienes preguntas sobre estos Términos y Condiciones, escríbenos a hello@whagons.com.'],
      },
    ],
    ctaTitle: '¿Quieres revisar Whagons para tu empresa?',
    ctaDescription:
      'Podemos mostrarte cómo se adapta la plataforma a tu industria, estructura operativa y requisitos de implementación.',
    primaryCta: 'Agendar demo',
    secondaryCta: 'Hablar con Whagons',
  },
  en: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    intro:
      'These Terms & Conditions govern access to and use of the U.S. Whagons Hospitality website and the Whagons platform offered by Whagons Systems LLC. By accessing the website, requesting commercial information, or using the services, you accept these terms on your own behalf or on behalf of the organization you represent.',
    updatedLabel: 'Last updated',
    updatedDate: UPDATED.en,
    sections: [
      {
        title: '1. Who we are',
        body: [
          'Whagons Systems LLC is a California limited liability company. It offers Whagons Hospitality to U.S. hotels as a configured use of the Whagons operations platform for workflow ownership, due times, escalation, completion evidence, and manager visibility. The platform may also include task management, work plans, documentation, analytics, forms, approvals, integrations, and AI-assisted features.',
        ],
      },
      {
        title: '2. Eligibility and authority',
        body: [
          'You must have legal capacity to accept these terms. If you use Whagons on behalf of a company or other entity, you represent that you have authority to bind that organization to these terms.',
        ],
      },
      {
        title: '3. Permitted use',
        body: ['You may use the website and platform only for legitimate business purposes and in compliance with applicable law. You agree not to:'],
        bullets: [
          'Use Whagons for unlawful, fraudulent, deceptive, or rights-infringing activities.',
          'Attempt to gain unauthorized access to systems, accounts, data, or networks.',
          'Interfere with the security, stability, integrity, or performance of the service.',
          'Upload malicious code, harmful content, or information you do not have the right to process.',
          'Copy, resell, sublicense, reverse engineer, decompile, or commercially exploit the platform unless Whagons has given written permission.',
        ],
      },
      {
        title: '4. Accounts and organization responsibilities',
        body: [
          'You are responsible for activity conducted through your accounts, for maintaining credential confidentiality, for assigning appropriate permissions, and for ensuring that your end users comply with these terms and your organization’s internal policies.',
          'The customer organization is also responsible for the accuracy, legality, and legitimacy of the data it uploads to or processes through Whagons.',
        ],
      },
      {
        title: '5. Consent and notices',
        body: ['The customer is responsible for meeting the laws that apply to how it uses Whagons. In particular, the customer must:'],
        bullets: [
          'Get any consent the law requires to record calls. Some U.S. states and many countries require every party’s consent, and in Relay the customer sets its own recording and notice rules.',
          'Tell its employees about live location, clock-in location, presence and any other monitoring it turns on.',
          'Give the privacy notices required to guests, job candidates and people who submit its public forms.',
        ],
      },
      {
        title: '6. Customer data and intellectual property',
        body: [
          'Unless otherwise agreed in writing, you or your organization retain rights in the data, documents, forms, records, and other content uploaded to Whagons.',
          'Whagons may process customer data, including diagnostics about the customer’s use of the service, only to provide, secure and support the service.',
          'Whagons retains all rights in the platform, its design, brand, software, documentation, models, methodologies, improvements, and derivative works. Customer data is not part of those derivative works. These terms do not transfer Whagons intellectual property to the customer.',
        ],
        links: [{ label: 'Privacy Policy', href: '/en/privacy' }],
      },
      {
        title: '7. License to use the service',
        body: [
          'Subject to compliance with these terms and any applicable commercial order, Whagons grants you a limited, non-exclusive, non-transferable, revocable license to access and use the service during the applicable subscription or engagement term.',
        ],
      },
      {
        title: '8. AI, automation, and integration features',
        body: [
          'Whagons may offer recommendations, summaries, automations, conversational assistants, and third-party integrations. These features are intended to support operations, but they do not replace human judgment, management review, or the customer’s internal validation processes.',
          'You are responsible for reviewing decisions, approvals, automated communications, and operational outputs before acting on them in sensitive, regulated, safety-critical, employment-related, or contractual contexts.',
          'The AI providers that process requests, and how they handle data, are listed on our subprocessors page.',
        ],
        links: [{ label: 'Subprocessors', href: '/en/subprocessors' }],
      },
      {
        title: '9. Fees and commercial terms',
        body: [
          'Pricing, scope, usage limits, service periods, taxes, billing terms, and any specific commitments will be governed by the applicable proposal, quote, order form, statement of work, or commercial agreement between Whagons and the customer.',
          'If no separate commercial agreement exists, Whagons may suspend or limit access to paid services until commercial terms have been accepted by both parties.',
        ],
      },
      {
        title: '10. Availability, changes, and beta features',
        body: [
          'Whagons may update, improve, modify, or discontinue website or platform features from time to time. While we aim for reasonable continuity, we do not guarantee that the service will be uninterrupted, error-free, or suitable for every use case.',
          'Beta, pilot, preview, or experimental features may be offered on an “as is” basis, with limited support and frequent changes.',
        ],
      },
      {
        title: '11. Third-party services',
        body: [
          'The service may interoperate with third-party tools, including authentication, messaging, forms, infrastructure, or automation providers. Use of those services may be governed by their own terms and policies.',
          'Whagons is not responsible for failures, changes, or downtime caused solely by third-party services outside its reasonable control.',
        ],
      },
      {
        title: '12. Confidentiality and security',
        body: [
          'Each party will protect the other party’s confidential information using a reasonable standard of care and will use it only for purposes permitted by the commercial relationship or these terms.',
          'The foregoing does not apply to information that is public through no breach, already lawfully known, lawfully received from a third party, or required to be disclosed by law.',
        ],
      },
      {
        title: '13. Termination',
        body: [
          'We may suspend or terminate access to the website or platform in the event of material breach, misuse, security risk, non-payment, or legal requirement. You may also stop using the service at any time, subject to any active commercial commitments.',
          'After termination, provisions that should survive by their nature will remain in effect, including intellectual property, confidentiality, limitations of liability, and unpaid payment obligations.',
        ],
      },
      {
        title: '14. Disclaimer of warranties',
        body: [
          'To the maximum extent permitted by law, the website and platform are provided “as is” and “as available.” Whagons disclaims express and implied warranties, including merchantability, fitness for a particular purpose, non-infringement, accuracy of results, and uninterrupted availability.',
        ],
      },
      {
        title: '15. Limitation of liability',
        body: [
          'To the maximum extent permitted by applicable law, Whagons will not be liable for indirect, incidental, special, punitive, or consequential damages, or for lost revenue, profits, data, goodwill, or business interruption arising from use of or inability to use the service.',
          'Whagons aggregate liability relating to the service will be limited to the amounts actually paid by the customer to Whagons during the twelve months preceding the event giving rise to the claim or, if no fees were paid, one hundred U.S. dollars (USD 100).',
        ],
      },
      {
        title: '16. Governing law and disputes',
        body: [
          'Unless a written commercial agreement states otherwise, these terms are governed by the laws of the State of California, without regard to conflict-of-law rules.',
          'The parties will first attempt to resolve disputes in good faith. If that is not possible, the dispute will be submitted to the state or federal courts located in California unless otherwise agreed in writing.',
        ],
      },
      {
        title: '17. Changes to these terms',
        body: [
          'We may update these terms from time to time. The current version will be posted on this page together with its effective date. Continued use of the website or platform after a material change constitutes acceptance of the updated terms.',
        ],
      },
      {
        title: '18. Contact',
        body: ['If you have questions about these Terms & Conditions, contact us at hello@whagons.com.'],
      },
    ],
    ctaTitle: 'Want to review one hotel handoff?',
    ctaDescription:
      'Start with one real workflow and determine whether Whagons fits the hotel before discussing a broader implementation.',
    primaryCta: 'Book a demo',
    secondaryCta: 'Talk to Whagons',
  },
};

export const securityContent: Record<Language, LegalPageContent> = {
  es: {
    eyebrow: 'Legal',
    title: 'Política de Seguridad',
    intro:
      'Los controles de seguridad que Whagons Systems LLC aplica hoy en la plataforma Whagons. Solo describimos lo que está en funcionamiento.',
    updatedLabel: 'Última actualización',
    updatedDate: UPDATED.es,
    sections: [
      {
        title: '1. Una base de datos por organización',
        body: [
          'Los datos de cada organización se guardan en su propia base de datos. Un usuario entra en una organización a la vez, y el servidor dirige sus peticiones solo a la base de datos de esa organización.',
        ],
      },
      {
        title: '2. Cifrado en tránsito',
        body: ['Las conexiones con whagons.com y con la plataforma usan TLS.'],
      },
      {
        title: '3. Credenciales y claves de API',
        body: [
          'Las credenciales de las integraciones que conecta un cliente se cifran con AES-GCM antes de guardarse. Las claves de API se guardan solo como hash, así que la clave original no se puede volver a leer.',
        ],
      },
      {
        title: '4. Permisos en el servidor',
        body: [
          'El servidor decide qué puede leer y cambiar cada usuario según su rol y sus permisos. Los datos que un usuario no tiene permiso para ver no se envían a su dispositivo.',
        ],
      },
      {
        title: '5. Archivos privados',
        body: [
          'Los archivos subidos se guardan en un almacenamiento privado (Cloudflare R2). La app los abre mediante enlaces firmados que caducan.',
        ],
      },
      {
        title: '6. Inicio de sesión',
        body: [
          'El inicio de sesión funciona con Google Firebase. Una organización puede entrar con Microsoft Entra ID, que Whagons configura para ella.',
        ],
      },
      {
        title: '7. Acceso del personal de soporte',
        body: [
          'Ingenieros autorizados de Whagons pueden entrar en la organización de un cliente y actuar como uno de sus usuarios para dar soporte. Solo pueden hacerlo los ingenieros de una lista aprobada. Hoy no se pide a la organización que apruebe cada acceso y estos accesos no quedan en un registro que la organización pueda ver.',
        ],
      },
      {
        title: '8. Detección de fallos',
        body: [
          'La app envía informes de error automáticos que nos avisan cuando algo falla. Qué contienen está en la Política de Privacidad.',
        ],
        links: [{ label: 'Política de Privacidad', href: '/es/privacy' }],
      },
      {
        title: '9. Proveedores',
        body: ['Los servicios externos que reciben datos, y dónde están, se publican en nuestra lista de subencargados.'],
        links: [{ label: 'Subencargados', href: '/es/subprocessors' }],
      },
      {
        title: '10. Responsabilidades del cliente',
        body: ['La seguridad de una implementación también depende del cliente. Recomendamos:'],
        bullets: [
          'Asignar a cada usuario solo los permisos que necesita.',
          'Revisar periódicamente cuentas activas, roles, aprobaciones y flujos automatizados.',
          'Capacitar a los usuarios sobre manejo de credenciales, phishing, archivos y procesos sensibles.',
          'Probar integraciones, automatizaciones y reglas antes de usarlas en procesos críticos.',
          'Avisar a Whagons de inmediato ante cualquier actividad sospechosa o incidente.',
        ],
      },
      {
        title: '11. Reporte de vulnerabilidades',
        body: [
          'Para reportar una posible vulnerabilidad o incidente, escríbenos a hello@whagons.com con todo el contexto que puedas.',
        ],
      },
      {
        title: '12. Cambios a esta política',
        body: ['Cuando cambien nuestros controles, actualizaremos esta página con su fecha.'],
      },
    ],
    ctaTitle: '¿Necesitas conversar sobre seguridad?',
    ctaDescription: 'Podemos darte más detalle sobre estos controles y cómo se aplican a tu organización.',
    primaryCta: 'Solicitar demo',
    secondaryCta: 'Contactar a Whagons',
  },
  en: {
    eyebrow: 'Legal',
    title: 'Security Policy',
    intro:
      'The security controls Whagons Systems LLC runs in the Whagons platform today. We describe only what is in place.',
    updatedLabel: 'Last updated',
    updatedDate: UPDATED.en,
    sections: [
      {
        title: '1. A separate database per organization',
        body: [
          'Each organization’s data is kept in its own database. A user signs in to one organization at a time, and the server sends their requests only to that organization’s database.',
        ],
      },
      {
        title: '2. Encryption in transit',
        body: ['Connections to whagons.com and to the platform use TLS.'],
      },
      {
        title: '3. Credentials and API keys',
        body: [
          'Credentials for the integrations a customer connects are encrypted with AES-GCM before they are stored. API keys are stored only as hashes, so the original key cannot be read back.',
        ],
      },
      {
        title: '4. Permissions on the server',
        body: [
          'The server decides what each user can read and change, based on their role and permissions. Data a user is not allowed to see is not sent to their device.',
        ],
      },
      {
        title: '5. Private files',
        body: [
          'Uploaded files are kept in private storage (Cloudflare R2). The app opens them through signed links that expire.',
        ],
      },
      {
        title: '6. Sign-in',
        body: [
          'Sign-in runs on Google Firebase. An organization can sign in with Microsoft Entra ID, which Whagons sets up for it.',
        ],
      },
      {
        title: '7. Support staff access',
        body: [
          'Authorized Whagons engineers can open a customer’s organization and act as one of its users to provide support. Only engineers on an approved list can do this. Today the organization is not asked to approve each visit, and visits are not recorded in a log the organization can see.',
        ],
      },
      {
        title: '8. Finding failures',
        body: [
          'The app sends automatic error reports that tell us when something fails. What they contain is set out in the Privacy Policy.',
        ],
        links: [{ label: 'Privacy Policy', href: '/en/privacy' }],
      },
      {
        title: '9. Vendors',
        body: ['The outside services that receive data, and where they are, are published on our subprocessors page.'],
        links: [{ label: 'Subprocessors', href: '/en/subprocessors' }],
      },
      {
        title: '10. Customer responsibilities',
        body: ['Security also depends on the customer. We recommend that customers:'],
        bullets: [
          'Give each user only the permissions they need.',
          'Review active accounts, roles, approvals, and automated workflows regularly.',
          'Train users on credential handling, phishing, files, and sensitive processes.',
          'Test integrations, automations, and rules before using them in critical processes.',
          'Report suspicious activity or incidents to Whagons without delay.',
        ],
      },
      {
        title: '11. Vulnerability reporting',
        body: [
          'To report a possible vulnerability or incident, write to hello@whagons.com with as much context as you can.',
        ],
      },
      {
        title: '12. Changes to this policy',
        body: ['When our controls change, we will update this page and its date.'],
      },
    ],
    ctaTitle: 'Need to talk through security?',
    ctaDescription: 'We can give you more detail on these controls and how they apply to your organization.',
    primaryCta: 'Request a demo',
    secondaryCta: 'Contact Whagons',
  },
};

export const dataRetentionContent: Record<Language, LegalPageContent> = {
  es: {
    eyebrow: 'Legal',
    title: 'Política de Retención de Datos',
    intro:
      'Cuánto tiempo guarda Whagons cada tipo de dato de la plataforma y qué lo elimina: un proceso automático, una solicitud o un control que todavía está por construir.',
    updatedLabel: 'Última actualización',
    updatedDate: UPDATED.es,
    sections: [
      {
        title: '1. Alcance',
        body: [
          'Este calendario cubre los datos de la plataforma Whagons y los datos que Whagons guarda para sí misma. Los clientes controlan los datos de su plataforma y pueden pedirnos que los eliminemos.',
        ],
      },
      {
        title: '2. Calendario de retención',
        body: [
          '“Automático” significa que un proceso programado elimina los datos. “A solicitud” significa que los eliminamos cuando el cliente lo pide (o tú, para los datos que controla Whagons). “Previsto” significa que el control todavía no existe; indicamos el objetivo.',
        ],
        table: {
          columns: ['Categoría', 'Plazo de retención', 'Cómo se aplica'],
          rows: [
            ['Reportes de fallos y sus adjuntos', 'Se eliminan a los 12 meses', 'Automático'],
            ['Borradores de tareas por voz y su audio', '7 días', 'Automático'],
            ['Ubicación en vivo', 'Solo se guarda el último punto. Se elimina al dejar de compartir o tras 12 horas sin actualizarse', 'Automático'],
            ['Grabaciones y transcripciones de llamadas', 'Hasta que el cliente las elimina', 'A solicitud'],
            ['Copia de las grabaciones en Telnyx', 'Se elimina cuando la grabación pasa al almacenamiento de Whagons', 'Automático'],
            ['Registros de ejecuciones de agentes de IA', '90 días', 'Automático'],
            ['Informes de error', 'Todavía sin caducidad automática; objetivo de 12 meses', 'Previsto'],
            ['Datos del cliente al terminar la suscripción', 'Eliminación a solicitud, con un objetivo de 90 días. La purga automática completa está prevista', 'A solicitud'],
            ['Respaldos', 'Existen para recuperarnos de fallos. Detalles a solicitud', 'A solicitud'],
            ['Demás datos de la plataforma (tareas, archivos, personal, huéspedes, conversaciones con el asistente y similares)', 'Hasta que el cliente los elimina o pide su eliminación', 'A solicitud'],
            ['Solicitudes del sitio web en nuestra lista de correo', 'Hasta que te das de baja o pides que te eliminemos', 'A solicitud'],
          ],
        },
      },
      {
        title: '3. Eliminar desde la app',
        body: [
          'Eliminar una tarea en la app la archiva, y quitar a un miembro lo desactiva. Si un registro debe borrarse por completo, el cliente puede pedírnoslo.',
        ],
      },
      {
        title: '4. Solicitudes de eliminación',
        body: [
          'Envía las solicitudes a hello@whagons.com. Para datos de la plataforma, la solicitud debe venir del cliente o pasar por él, porque es quien controla esos datos. Verificaremos quién hace la solicitud.',
        ],
      },
      {
        title: '5. Respaldos',
        body: [
          'Hacemos respaldos para recuperar el servicio ante fallos. Si necesitas detalles sobre ellos, escríbenos.',
        ],
      },
      {
        title: '6. Cambios y contacto',
        body: [
          'Cuando un control previsto entre en funcionamiento, o cambie un plazo, actualizaremos esta página con su fecha. Para preguntas, escríbenos a hello@whagons.com.',
        ],
        links: [{ label: 'Política de Privacidad', href: '/es/privacy' }],
      },
    ],
    ctaTitle: '¿Tienes preguntas sobre tus datos?',
    ctaDescription: 'Escríbenos y te respondemos sobre retención, eliminación o cualquier solicitud de datos.',
    primaryCta: 'Solicitar demo',
    secondaryCta: 'Escribir a Whagons',
  },
  en: {
    eyebrow: 'Legal',
    title: 'Data Retention Policy',
    intro:
      'How long Whagons keeps each kind of platform data, and what removes it: a scheduled job, a request, or a control that is still to be built.',
    updatedLabel: 'Last updated',
    updatedDate: UPDATED.en,
    sections: [
      {
        title: '1. Scope',
        body: [
          'This schedule covers data in the Whagons platform and the data Whagons keeps for itself. Customers control their platform data and can ask us to delete it.',
        ],
      },
      {
        title: '2. Retention schedule',
        body: [
          '“Automatic” means a scheduled job deletes the data. “On request” means we delete it when the customer asks (or you ask, for data Whagons controls). “Planned” means the control does not exist yet; we give the target.',
        ],
        table: {
          columns: ['Category', 'Retention period', 'How it is enforced'],
          rows: [
            ['Bug reports and their attachments', 'Deleted after 12 months', 'Automatic'],
            ['Voice task drafts and their audio', '7 days', 'Automatic'],
            ['Live location', 'Only the latest point is kept. Deleted when sharing stops or after 12 hours without an update', 'Automatic'],
            ['Call recordings and transcripts', 'Kept until the customer deletes them', 'On request'],
            ['Copy of call recordings at Telnyx', 'Deleted once the recording reaches Whagons storage', 'Automatic'],
            ['AI agent run records', '90 days', 'Automatic'],
            ['Error reports', 'No automatic expiry yet; target 12 months', 'Planned'],
            ['Customer data after the subscription ends', 'Deleted on request, with a 90-day target. A full automated purge is planned', 'On request'],
            ['Backups', 'Kept to recover from failures. Details on request', 'On request'],
            ['Other platform data (tasks, files, people, guests, assistant conversations and similar)', 'Until the customer deletes it or asks us to delete it', 'On request'],
            ['Website requests on our email list', 'Until you unsubscribe or ask us to remove you', 'On request'],
          ],
        },
      },
      {
        title: '3. Deleting in the app',
        body: [
          'Deleting a task in the app archives it, and removing a member deactivates them. If a record must be erased completely, the customer can ask us.',
        ],
      },
      {
        title: '4. Deletion requests',
        body: [
          'Send requests to hello@whagons.com. For platform data, the request must come from or through the customer, because the customer controls that data. We will verify who is asking.',
        ],
      },
      {
        title: '5. Backups',
        body: ['We keep backups to recover the service from failures. If you need details about them, write to us.'],
      },
      {
        title: '6. Changes and contact',
        body: [
          'When a planned control goes live, or a period changes, we will update this page and its date. For questions, write to hello@whagons.com.',
        ],
        links: [{ label: 'Privacy Policy', href: '/en/privacy' }],
      },
    ],
    ctaTitle: 'Questions about your data?',
    ctaDescription: 'Write to us about retention, deletion, or any data request.',
    primaryCta: 'Request a demo',
    secondaryCta: 'Email Whagons',
  },
};

const DELETE_ACCOUNT_UPDATED = { es: '18 de diciembre de 2026', en: 'December 18, 2026' } as const;

const DELETE_ACCOUNT_MAILTO_EN =
  'mailto:hello@whagons.com?subject=Account%20deletion%20request&body=' +
  encodeURIComponent(
    [
      'Please delete my Whagons 5 account.',
      '',
      'Account email:',
      'Full name (optional):',
      'Organization name:',
    ].join('\n')
  );

const DELETE_ACCOUNT_MAILTO_ES =
  'mailto:hello@whagons.com?subject=Solicitud%20de%20eliminaci%C3%B3n%20de%20cuenta&body=' +
  encodeURIComponent(
    [
      'Por favor eliminen mi cuenta de Whagons 5.',
      '',
      'Correo de la cuenta:',
      'Nombre completo (opcional):',
      'Nombre de la organización:',
    ].join('\n')
  );

export const deleteAccountContent: Record<Language, LegalPageContent> = {
  es: {
    eyebrow: 'Legal',
    title: 'Eliminar tu cuenta de Whagons 5',
    intro:
      'Cómo solicitar la eliminación de tu cuenta en la app y plataforma Whagons 5 (publicada por Whagons Systems LLC), qué datos personales se eliminan, qué registros de la organización pueden conservarse y cuánto tarda el proceso.',
    updatedLabel: 'Última actualización',
    updatedDate: DELETE_ACCOUNT_UPDATED.es,
    sections: [
      {
        title: '1. Aplicación y desarrollador',
        body: [
          'Esta página aplica a Whagons 5 (app de Android com.whagons.v5, app de iOS y plataforma web de Whagons), desarrollada y publicada por Whagons Systems LLC. No aplica a la versión heredada Whagons 4.',
          'Esta página es pública y no requiere iniciar sesión ni conocer el subdominio de ninguna organización. Tu cuenta personal de acceso en Whagons 5 funciona en todas las organizaciones a las que perteneces, mientras que el trabajo operativo registrado dentro de cada organización pertenece a esa organización.',
        ],
      },
      {
        title: '2. Cómo solicitar la eliminación de tu cuenta o de datos de una organización',
        body: [
          'Puedes elegir entre eliminar toda tu cuenta de Whagons 5 (en todas las organizaciones) o solicitar la eliminación de tu membresía y datos personales solo en una organización específica manteniendo activa tu cuenta global. Puedes enviar la solicitud desde la app móvil o por correo electrónico desde cualquier navegador:',
        ],
        bullets: [
          'Desde la app de Whagons 5: abre Whagons 5, ve a Ajustes → Eliminar Cuenta, revisa el resumen y toca «Enviar solicitud». La app abrirá un correo preparado para hello@whagons.com con los datos de tu cuenta.',
          'Desde esta página o por correo electrónico (sin iniciar sesión): usa el formulario de preparación de arriba o escribe directamente a hello@whagons.com desde el correo con el que inicias sesión, indicando si deseas eliminar toda tu cuenta de Whagons 5 o solo tus datos de una organización específica, junto con tu correo de cuenta y el nombre de la organización.',
        ],
        after: [
          'Si ya no tienes acceso a la app o dejaste la organización, envía el correo directamente a hello@whagons.com desde tu dirección registrada.',
        ],
        action: {
          label: 'Enviar solicitud a hello@whagons.com',
          href: DELETE_ACCOUNT_MAILTO_ES,
        },
      },
      {
        title: '3. Datos que se eliminan',
        body: [
          'Si solicitas la eliminación completa de tu cuenta de Whagons 5, borramos tu cuenta global y los datos personales vinculados a ella en todas las organizaciones. Si solicitas eliminar tus datos solo en una organización específica, retiramos únicamente tu membresía y los elementos solicitados en esa organización:',
        ],
        bullets: [
          'Cuenta y credenciales de inicio de sesión (eliminación completa): tu cuenta de autenticación en Whagons 5 (Google Firebase / Identity Platform) y las sesiones activas.',
          'Perfil de usuario: tu nombre, dirección de correo electrónico, número de teléfono (si lo añadiste) y foto de perfil asociados a tu cuenta o a la organización indicada.',
          'Membresía y acceso a organizaciones: tu acceso y registro de miembro en las organizaciones correspondientes.',
          'Tokens de dispositivo y notificaciones push: los tokens de Android (FCM), iOS (APNs) y navegador utilizados para enviar notificaciones.',
          'Preferencias personales: el idioma y los ajustes de interfaz o notificaciones guardados para tu cuenta.',
        ],
      },
      {
        title: '4. Datos que pueden conservarse o anonimizarse',
        body: [
          'Algunos registros no pertenecen a tu cuenta individual o están sujetos a retención temporal por razones operativas, técnicas o legales:',
        ],
        bullets: [
          'Registros operativos de la organización: las tareas, comentarios, fotos, archivos adjuntos, formularios, aprobaciones, mensajes y registros de actividad que creaste para tu empleador u organización pertenecen a esa organización (responsable de esos datos). Según la política de tu organización y nuestra Política de Retención de Datos, esos registros pueden conservarse o desvincularse/anonimizarse respecto a tu cuenta.',
          'Si también deseas que se eliminen registros operativos dentro de tu organización, solicítalo a un administrador de tu organización o indícalo en tu correo para que traslademos tu petición a la organización.',
          'Respaldos y registros técnicos o legales: las copias de seguridad destinadas a recuperación ante fallos, los informes técnicos de error y los registros necesarios por obligaciones legales o de facturación se conservan temporalmente hasta que caducan o rotan conforme a nuestra Política de Retención de Datos.',
        ],
        links: [
          { label: 'Política de Retención de Datos', href: '/es/data-retention' },
          { label: 'Política de Privacidad', href: '/es/privacy' },
        ],
      },
      {
        title: '5. Verificación y plazo de procesamiento',
        body: [
          'Al recibir tu solicitud en hello@whagons.com, verificamos que proviene del titular de la cuenta (por ejemplo, confirmando desde el correo registrado).',
          'Confirmamos la recepción por correo electrónico y completamos la eliminación de la cuenta en un plazo máximo de 30 días desde la verificación (normalmente en pocos días hábiles). Te enviaremos un correo de confirmación cuando el proceso termine.',
          'Puedes seguir usando tu cuenta hasta que completemos la eliminación, salvo que nos pidas desactivar el acceso de inmediato. Las copias en respaldos de recuperación se depuran según su ciclo normal de expiración.',
        ],
      },
    ],
    ctaTitle: '¿Necesitas eliminar tu cuenta de Whagons 5?',
    ctaDescription:
      'Envía tu solicitud directamente a hello@whagons.com indicando tu correo de inicio de sesión y el nombre de tu organización.',
    primaryCta: 'Solicitar eliminación por correo',
    primaryCtaHref: DELETE_ACCOUNT_MAILTO_ES,
    secondaryCta: 'Ver Política de Privacidad',
    secondaryCtaHref: '/es/privacy',
  },
  en: {
    eyebrow: 'Legal',
    title: 'Delete Your Whagons 5 Account',
    intro:
      'How to request deletion of your account in the Whagons 5 app and platform (published by Whagons Systems LLC), what personal data is deleted, what organization-owned operational records may be retained, and how long processing takes.',
    updatedLabel: 'Last updated',
    updatedDate: DELETE_ACCOUNT_UPDATED.en,
    sections: [
      {
        title: '1. App and developer',
        body: [
          'This page applies to Whagons 5 (Android app com.whagons.v5, iOS app, and Whagons web platform), developed and published by Whagons Systems LLC. It does not apply to legacy Whagons 4.',
          'This page is public and works without signing in or knowing an organization subdomain. Your personal Whagons 5 sign-in account works across any organizations you belong to, while operational work recorded inside each organization belongs to that organization.',
        ],
      },
      {
        title: '2. How to request account or organization data deletion',
        body: [
          'You can choose to delete your entire Whagons 5 account (across all organizations) or request removal of your membership and personal data for a specific organization while keeping your global account active. Submit your request from the mobile app or by email from any browser:',
        ],
        bullets: [
          'In the Whagons 5 app: open Whagons 5, go to Settings → Delete Account, review the summary, and tap "Send request". The app opens a pre-filled email addressed to hello@whagons.com with your account details.',
          'From this page or by email (no sign-in required): use the request helper above or email hello@whagons.com directly from the email address you use to sign in, specifying whether you want to delete your entire Whagons 5 account or only your data for a specific organization, along with your account email and organization name.',
        ],
        after: [
          'If you no longer have access to the app or have left the organization, email hello@whagons.com directly from your registered email address.',
        ],
        action: {
          label: 'Email hello@whagons.com to delete account',
          href: DELETE_ACCOUNT_MAILTO_EN,
        },
      },
      {
        title: '3. Data that is deleted',
        body: [
          'If you request full Whagons 5 account deletion, we delete your global sign-in account and the personal details tied to it across all organizations. If you request deletion for a specific organization only, we remove your membership and the requested personal details for that organization:',
        ],
        bullets: [
          'Sign-in account and credentials (full deletion): your Whagons 5 authentication account (Google Firebase / Identity Platform) and active sessions.',
          'User profile details: your display name, account email address, phone number (if provided), and profile photo linked to your account or the specified organization.',
          'Organization membership and access: your workspace membership and access for the relevant organizations.',
          'Device and push notification tokens: Android (FCM), iOS (APNs), and web push tokens and device registrations used to deliver notifications.',
          'Personal preferences: language, notification, and interface preferences saved for your account.',
        ],
      },
      {
        title: '4. Data that may be retained or anonymized',
        body: [
          'Certain records are owned by your organization or retained temporarily for operational, technical, or legal reasons:',
        ],
        bullets: [
          'Organization-owned operational records: tasks, comments, photos, uploaded files, forms, approvals, chat messages, and activity logs created for your employer or organization belong to that organization (the data controller). Per your organization’s policy and our Data Retention Policy, those records may be retained or anonymized after your personal account is deleted.',
          'If you also want organization-owned operational records removed, contact your organization’s administrator or note it in your email so we can forward the request to the organization.',
          'Backups and technical or legal records: disaster-recovery backups, technical error logs, and records required for legal or billing compliance may be retained temporarily until they expire or rotate out under our Data Retention Policy.',
        ],
        links: [
          { label: 'Data Retention Policy', href: '/en/data-retention' },
          { label: 'Privacy Policy', href: '/en/privacy' },
        ],
      },
      {
        title: '5. Verification and processing timeframe',
        body: [
          'After we receive your request at hello@whagons.com, we verify that it comes from the account holder (for example, by confirming from your registered email address).',
          'We confirm receipt by email and complete account deletion within 30 days of verification (typically within a few business days). We will email you once deletion is complete.',
          'You can continue using your account until deletion is processed unless you ask us to disable access immediately. Copies in disaster-recovery backups clear on their normal expiration cycle.',
        ],
      },
    ],
    ctaTitle: 'Ready to request account deletion?',
    ctaDescription:
      'Send your request directly to hello@whagons.com with your sign-in email address and organization name.',
    primaryCta: 'Email hello@whagons.com',
    primaryCtaHref: DELETE_ACCOUNT_MAILTO_EN,
    secondaryCta: 'View Privacy Policy',
    secondaryCtaHref: '/en/privacy',
  },
};
