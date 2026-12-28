import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import Reveal from '../components/Reveal';

const LEGAL_COPY = {
  privacy: {
    en: [
      {
        heading: '1. Introduction',
        body: "Welcome to Enea's Fish & Wine. We respect your privacy and protect any personal information shared when reserving a table, contacting our market counter, or subscribing to seasonal notes.",
      },
      {
        heading: '2. Information We Collect',
        body: 'When you fill out a table request or contact form, we collect your name, email address, phone number, preferred date/time, seating note, and any dietary requirements you voluntarily provide.',
      },
      {
        heading: '3. How We Use Information',
        body: 'Information is used solely to confirm table reservations, prepare fresh counter pre-orders, reply to inquiries, and share coastal updates if requested.',
      },
      {
        heading: '4. Local Browser Storage',
        body: 'This website stores your preferred language (EN/SQ) and optional Google review reminder snooze state locally in your browser. No invasive tracking profiles are sold or shared.',
      },
      {
        heading: '5. Contact',
        body: `For privacy requests, call ${BUSINESS_INFO.phone} or email ${BUSINESS_INFO.email}, or visit us at ${BUSINESS_INFO.address}.`,
      },
    ],
    sq: [
      {
        heading: '1. Hyrje',
        body: "Mirë se vini tek Enea's Fish & Wine. Ne respektojmë privatësinë tuaj dhe mbrojmë çdo informacion personal të ndarë gjatë rezervimit të tavolinës ose kontaktit me banakun tonë.",
      },
      {
        heading: '2. Informacioni Që Mbledhim',
        body: 'Kur plotësoni formularin e rezervimit ose kontaktit, mbledhim emrin, emailin, telefonin, datën/orën e preferuar dhe shënimet ushqimore që jepni vullnetarisht.',
      },
      {
        heading: '3. Përdorimi i Informacionit',
        body: 'Të dhënat përdoren vetëm për konfirmimin e rezervimeve, përgatitjen e porosive të peshkut të freskët dhe përgjigjen ndaj pyetjeve tuaja.',
      },
      {
        heading: '4. Ruajtja Lokale në Shfletues',
        body: 'Kjo faqe ruan lokalisht gjuhën tuaj të preferuar (EN/SQ) dhe gjendjen e kujtesës për vlerësimin në Google. Asnjë e dhënë nuk shitet te palë të treta.',
      },
      {
        heading: '5. Kontakti',
        body: `Për pyetje mbi privatësinë, telefononi ${BUSINESS_INFO.phone}, shkruani në ${BUSINESS_INFO.email}, ose na vizitoni në ${BUSINESS_INFO.address}.`,
      },
    ],
  },
  terms: {
    en: [
      {
        heading: '1. Acceptance of Terms',
        body: "By browsing the Enea's Fish & Wine website, you agree to these terms covering table requests, fresh catch availability, and external review links.",
      },
      {
        heading: '2. Table Reservations',
        body: 'Submitted reservation requests are confirmed by our host desk via phone or WhatsApp. For groups of 8+ guests, please contact us directly so we can reserve morning catch portions.',
      },
      {
        heading: '3. Market Counter & Pricing',
        body: 'Because we serve wild Adriatic seafood bought fresh daily, catch varieties and seasonal weights may vary slightly day to day.',
      },
      {
        heading: '4. Allergies & Shellfish',
        body: 'Please inform your server of any crustacean, mollusk, fish, or sulfite allergies before ordering. Our kitchen prepares fresh seafood continuously.',
      },
      {
        heading: '5. Craft & Attribution',
        body: `Website designed and engineered by QuolyTech (${BUSINESS_INFO.quolytechUrl}).`,
      },
    ],
    sq: [
      {
        heading: '1. Pranimi i Kushteve',
        body: "Duke përdorur faqen e Enea's Fish & Wine, ju pranoni këto kushte lidhur me kërkesat e rezervimit dhe disponueshmërinë e peshkut.",
      },
      {
        heading: '2. Rezervimet e Tavolinave',
        body: 'Kërkesat për rezervim konfirmohen nga ekipi ynë përmes telefonit ose WhatsApp. Për grupe mbi 8 persona, ju lutemi na telefononi paraprakisht.',
      },
      {
        heading: '3. Banaku i Peshkut & Çmimet',
        body: 'Meqenëse punojmë me peshk të egër të freskët çdo mëngjes, llojet dhe pesha e ditës mund të ndryshojnë sipas gjuetisë.',
      },
      {
        heading: '4. Alergjitë Ushqimore',
        body: 'Ju lutemi njoftoni stafin për çdo alergji ndaj krustaceve, guaskave ose peshkut para porosisë.',
      },
      {
        heading: '5. Ndërtimi Digjital',
        body: `Faqja u dizajnua dhe ndërtua nga QuolyTech (${BUSINESS_INFO.quolytechUrl}).`,
      },
    ],
  },
};

export default function LegalPage({ type = 'privacy' }) {
  const { lang, t } = useLanguage();
  const title = type === 'privacy' ? t.legal.privacyTitle : t.legal.termsTitle;
  const sections = LEGAL_COPY[type]?.[lang] || LEGAL_COPY.privacy.en;

  return (
    <section style={{ padding: '132px 24px 110px', backgroundColor: 'var(--bg-void)' }}>
      <div className="container-narrow">
        <Reveal style={{ marginBottom: '48px' }}>
          <div className="eyebrow eyebrow--accent">{t.legal.eyebrow}</div>
          <h1 className="h1-display" style={{ marginTop: '14px' }}>
            {title}
          </h1>
          <p className="body-sm" style={{ marginTop: '12px' }}>
            {t.legal.lastUpdated}
          </p>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {sections.map((sec, idx) => (
            <Reveal key={sec.heading} delay={0.05 * idx}>
              <div className="card-surface" style={{ padding: '26px 28px' }}>
                <h2 className="h4-card" style={{ marginBottom: '8px' }}>
                  {sec.heading}
                </h2>
                <p className="body-md">{sec.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
