import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, Mail, Globe, AtSign, BriefcaseBusiness, Send } from 'lucide-react';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SimpleInfoPage } from '../components/Shared.jsx';
import { requestApi } from '../services/requestApi.js';
import './InfoPages.css';
import './ContactPage.css';

const contactDetails = {
  email: '',
  instagram: '',
  facebook: ''
};

const emptyContactForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

const content = {
  az: {
    aboutTitle: 'Salam, mən Afsanayam 👋',

    aboutText: [
      'Rəsm mənim üçün dünyanı fərqli gözlə görməyin və hisslərimi ifadə etməyin bir yoludur.',
      'Təbiətin gözəlliyindən, gündəlik həyatın kiçik detallarından və ətrafımdakı dünyadan ilham alıram.',
      'Blue Sparrow vasitəsilə öz yaradıcılığımı və sənətə olan sevgimi sizinlə bölüşürəm.'
    ],

    aboutImageAlt: 'Dağlar və göl mənzərəsi',
    contactTitle: 'Gəlin əlaqə saxlayaq',
    contactText: 'Sənət, əməkdaşlıq və suallarınız üçün mənə yaza bilərsiniz.',
    contactFormTitle: 'Mənə yazın',
    contactFormDescription: 'Aşağıdakı formanı dolduraraq mesajınızı birbaşa mənə göndərə bilərsiniz.',
    contactName: 'Ad və soyad',
    contactNamePlaceholder: 'Adınızı və soyadınızı daxil edin',
    contactEmail: 'E-poçt',
    contactEmailPlaceholder: 'E-poçt ünvanınızı daxil edin',
    contactSubject: 'Mövzu',
    contactSubjectPlaceholder: 'Mesajınızın mövzusu',
    contactMessage: 'Mesaj',
    contactMessagePlaceholder: 'Mesajınızı burada yazın...',
    contactSend: 'Mesaj göndər',
    contactSending: 'Göndərilir...',
    contactInfoTitle: 'Əlaqə məlumatları',
    contactInfoDescription: 'Birbaşa əlaqə saxlamaq üçün aşağıdakı vasitələrdən istifadə edə bilərsiniz.',
    contactInstagram: 'Instagram',
    contactFacebook: 'Facebook',
    contactQuote: 'Sənət bizi birləşdirir.',
    contactPending: 'Tezliklə əlavə olunacaq',
    contactSuccess: 'Mesajınız uğurla göndərildi. Tezliklə sizinlə əlaqə saxlayacağıq!',
    contactError: 'Mesaj göndərilərkən xəta baş verdi. Yenidən cəhd edin.',
    contactNetworkError: 'Serverlə əlaqə yaratmaq mümkün olmadı.',
    contactUncertain: 'Mesajın qəbul edildiyini təsdiqləmək mümkün olmadı.',
    contactRateLimit: 'Çox sayda müraciət göndərilib. Bir qədər sonra yenidən cəhd edin.',
    contactInvalidName: 'Ad və soyad 3–100 simvoldan ibarət olmalıdır.',
    contactInvalidEmail: 'Düzgün e-poçt ünvanı daxil edin.',
    contactInvalidSubject: 'Mövzu 2–200 simvoldan ibarət olmalıdır.',
    contactInvalidMessage: 'Mesaj 5–3000 simvoldan ibarət olmalıdır.',
    contactInvalidForm: 'Daxil etdiyiniz məlumatları yoxlayın.',

    howTitle: 'Sifariş necə edilir?',
    howIntro: 'Bəyəndiyiniz sənət əsərini sadə addımlarla sifariş edin.',
    viewArtworks: 'Bütün əsərlərə bax',

    howSteps: [
      [
        'Əsərlərlə tanış olun',
        'Qalereyada təqdim olunan sənət əsərlərinə baxın.'
      ],
      [
        'Əsəri seçin',
        'Bəyəndiyiniz əsərin səhifəsinə daxil olaraq şəkilləri və məlumatları nəzərdən keçirin.'
      ],
      [
        'Sifariş məlumatlarını daxil edin',
        'Sifariş et düyməsinə klikləyərək ad və soyad, e-poçt, WhatsApp nömrəsi və ünvanınızı daxil edin.'
      ],
      [
        'Sifarişi göndərin',
        'Məlumatlarınız administratora göndəriləcək.'
      ],
      [
        'Təsdiqi gözləyin',
        'Sifarişiniz nəzərdən keçirildikdən sonra sizinlə əlaqə saxlanılacaq.'
      ]
    ],

    faqTitle: 'Suallar və cavablar',

    faq: [
      [
        'Rəsm əsərini necə sifariş edə bilərəm?',
        'Əsərin səhifəsində Sifariş et düyməsinə klikləyin və tələb olunan məlumatları daxil edin.'
      ],
      [
        'Sifariş üçün qeydiyyatdan keçmək lazımdır?',
        'Xeyr. Əsəri qeydiyyatdan keçmədən sifariş edə bilərsiniz.'
      ],
      [
        'Sifarişdən sonra nə baş verir?',
        'Müraciət administratora göndərilir. Sifariş nəzərdən keçirildikdən sonra sizinlə əlaqə saxlanılacaq.'
      ],
      [
        'Satıldı statusu nə zaman görünür?',
        'Administrator sifarişi təsdiqlədikdən sonra əsər Satıldı statusuna keçir.'
      ],
      [
        'Satılmış əsəri sifariş edə bilərəm?',
        'Xeyr. Satılmış əsərlər qalereyada göstərilə bilər, lakin yenidən sifariş edilə bilməz.'
      ],
      [
        'Onlayn ödəniş varmı?',
        'Hazırda platformada kartla onlayn ödəniş tutulmur.'
      ],
      [
        'Əlavə suallar üçün necə əlaqə saxlaya bilərəm?',
        'Əlaqə səhifəsindəki formanı dolduraraq mesaj göndərə bilərsiniz.'
      ]
    ],

    termsTitle: 'İstifadə şərtləri',

    termsText: [
      'Bluesparrow sənət əsərlərinin təqdim və sifariş edilməsi üçün rəqəmsal platformadır.',
      'Saytda təqdim edilən əsərlər administrator tərəfindən idarə olunur.',
      'Müştəri sifariş formasında təqdim etdiyi məlumatların düzgünlüyünə cavabdehdir.',
      'Sifariş göndərmək avtomatik satış və ya ödəniş demək deyil. Son qərar administrator tərəfindən verilir.',
      'Satılmış əsərlər yenidən sifariş edilə bilməz.',
      'Əsərlərin müəllif hüquqları və istifadə icazələri müvafiq hüquq sahiblərinə məxsusdur.',
      'Bu ilkin mətn istifadəyə verilməzdən əvvəl hüquqi baxımdan təsdiqlənməlidir.'
    ],

    privacyTitle: 'Məxfilik haqqında',

    privacyText: [
      'Mövcud istifadəçi hesablarının məlumatları hesabların idarə edilməsi məqsədilə saxlanılır.',
      'Şifrələr ASP.NET Core Identity mexanizmi ilə hash formasında saxlanılır.',
      'Əsərin səhifəsindəki sifariş formasından göndərilən ad və soyad, e-poçt, WhatsApp nömrəsi və ünvan məlumatları sifarişin idarə edilməsi üçün PostgreSQL bazasında saxlanılır.',
      'Səbət vasitəsilə göndərilən sifarişlərdə əlavə şəxsi məlumatlar da saxlanıla bilər.',
      'Əlaqə forması vasitəsilə göndərilən ad və soyad, e-poçt, mövzu və mesaj məlumatları müraciətlərin idarə edilməsi üçün saxlanılır.',
      'Sifarişin və əlaqə müraciətinin şəxsi məlumatları yalnız müvafiq səlahiyyətli administratorlara göstərilməlidir.',
      'Səbət və bəyənilənlər brauzerin lokal yaddaşında saxlanılır.',
      'Şəxsi məlumatların saxlanma müddəti, silinməsi və müraciət mexanizmi ictimai istifadədən əvvəl ayrıca müəyyənləşdirilməlidir.'
    ]
  },

  en: {
    aboutTitle: 'Hi, I am Afsana 👋',

    aboutText: [
      'For me, painting is a way to see the world differently and express my emotions.',
      'I find inspiration in the beauty of nature, the little details of everyday life, and the world around me.',
      'Through Blue Sparrow, I share my creativity and love for art with you.'
    ],

    aboutImageAlt: 'Mountain and lake landscape',
    contactTitle: 'Let’s connect',
    contactText: 'Feel free to contact me about art, collaborations or any questions.',
    contactFormTitle: 'Send me a message',
    contactFormDescription: 'Fill out the form below to send your message directly to me.',
    contactName: 'Full name',
    contactNamePlaceholder: 'Enter your full name',
    contactEmail: 'Email',
    contactEmailPlaceholder: 'Enter your email address',
    contactSubject: 'Subject',
    contactSubjectPlaceholder: 'Subject of your message',
    contactMessage: 'Message',
    contactMessagePlaceholder: 'Write your message here...',
    contactSend: 'Send message',
    contactSending: 'Sending...',
    contactInfoTitle: 'Contact information',
    contactInfoDescription: 'You can also reach me directly through the following channels.',
    contactInstagram: 'Instagram',
    contactFacebook: 'Facebook',
    contactQuote: 'Art brings us together.',
    contactPending: 'Coming soon',
    contactSuccess: 'Your message has been sent successfully. We will contact you soon!',
    contactError: 'An error occurred while sending your message. Please try again.',
    contactNetworkError: 'Unable to connect to the server.',
    contactUncertain: 'We could not confirm whether your message was received.',
    contactRateLimit: 'Too many requests. Please try again later.',
    contactInvalidName: 'Full name must contain between 3 and 100 characters.',
    contactInvalidEmail: 'Please enter a valid email address.',
    contactInvalidSubject: 'Subject must contain between 2 and 200 characters.',
    contactInvalidMessage: 'Message must contain between 5 and 3000 characters.',
    contactInvalidForm: 'Please check the information you entered.',

    howTitle: 'How to order',
    howIntro: 'Order your favorite artwork in a few simple steps.',
    viewArtworks: 'View all artworks',

    howSteps: [
      [
        'Explore the gallery',
        'Discover the artworks presented in the gallery.'
      ],
      [
        'Choose an artwork',
        'Open your favorite artwork to view its images and information.'
      ],
      [
        'Enter your order details',
        'Click Order artwork and enter your full name, email, WhatsApp number and address.'
      ],
      [
        'Submit your order',
        'Your information will be sent to the administrator.'
      ],
      [
        'Wait for confirmation',
        'We will contact you after reviewing your order.'
      ]
    ],

    faqTitle: 'Questions and answers',

    faq: [
      [
        'How can I order an artwork?',
        'Open the artwork page, click Order artwork and complete the required information.'
      ],
      [
        'Do I need an account to place an order?',
        'No. You can order an artwork without registering.'
      ],
      [
        'What happens after ordering?',
        'Your request is sent to the administrator. You will be contacted after your order has been reviewed.'
      ],
      [
        'When is artwork marked as sold?',
        'An artwork is marked Sold after the administrator approves the order.'
      ],
      [
        'Can I order an artwork that has already been sold?',
        'No. Sold artworks may remain visible in the gallery, but cannot be ordered again.'
      ],
      [
        'Is online payment available?',
        'Online card payments are not currently processed.'
      ],
      [
        'How can I ask additional questions?',
        'You can send a message using the form on the Contact page.'
      ]
    ],

    termsTitle: 'Terms of use',

    termsText: [
      'Bluesparrow is a platform for discovering and requesting artwork purchases.',
      'Artworks displayed on the website are managed by the administrator.',
      'Customers are responsible for providing accurate order information.',
      'Submitting an order does not automatically complete a sale or charge a payment. Orders are subject to administrator approval.',
      'Sold artworks cannot be ordered again.',
      'Copyright and usage rights belong to their respective rights holders.',
      'These preliminary terms require legal review before launch.'
    ],

    privacyTitle: 'Privacy information',

    privacyText: [
      'Existing user account information is stored for account management purposes.',
      'Passwords are stored as hashes using ASP.NET Core Identity.',
      'Full name, email, WhatsApp number and address submitted through the artwork order form are stored in PostgreSQL for order processing.',
      'Orders submitted through the shopping cart may include additional personal information.',
      'Full name, email, subject and message submitted through the contact form are stored to manage inquiries.',
      'Personal order and contact information must be restricted to authorized administrators.',
      'Cart and favorites are stored locally in the browser.',
      'Retention periods, deletion procedures and contact channels must be finalized before launch.'
    ]
  }
};

const aboutImage =
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=90';

export function AboutPage() {
  const { lang } = useLanguage();
  const c = content[lang] || content.az;

  return (
    <section className="artist-about-page">
      <div className="artist-about-container">
        <div className="artist-about-content">
          <div className="artist-about-text">
            <h1>{c.aboutTitle}</h1>

            <div className="artist-about-description">
              {c.aboutText.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="artist-about-image">
          <img src={aboutImage} alt={c.aboutImageAlt} loading="eager"/>
        </div>
      </div>
    </section>
  );
}

export function HowPage() {
  const { lang } = useLanguage();
  const c = content[lang] || content.az;

  return (
    <SimpleInfoPage title={c.howTitle} description={c.howIntro}>
      <div className="steps-grid">
        {c.howSteps.map(([title, description], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <div className="center">
        <Link className="btn btn-terra" to="/artworks">
          {c.viewArtworks}
          <ArrowRight size={18}/>
        </Link>
      </div>
    </SimpleInfoPage>
  );
}

export function FaqPage() {
  const { lang } = useLanguage();
  const c = content[lang] || content.az;

  return (
    <SimpleInfoPage title={c.faqTitle}>
      <div className="faq-list">
        {c.faq.map(([title, body], index) => (
          <details key={title} open={index === 0}>
            <summary>
              {title}
              <span>+</span>
            </summary>

            <p>{body}</p>
          </details>
        ))}
      </div>
    </SimpleInfoPage>
  );
}

export function ContactPage() {
  const { lang } = useLanguage();
  const c = content[lang] || content.az;

  const submittingRef = useRef(false);

  const [form, setForm] = useState({ ...emptyContactForm });
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const contacts = [
    {
      name: c.contactEmail,
      value: contactDetails.email,
      href: contactDetails.email ? `mailto:${contactDetails.email}` : '',
      Icon: Mail,
      type: 'email'
    },
    {
      name: c.contactInstagram,
      value: contactDetails.instagram ? `@${contactDetails.instagram}` : '',
      href: contactDetails.instagram ? `https://www.instagram.com/${contactDetails.instagram}/` : '',
      Icon: FaInstagram,
      type: 'instagram'
    },
    {
      name: c.contactFacebook,
      value: contactDetails.facebook,
      href: contactDetails.facebook ? `https://www.facebook.com/${contactDetails.facebook}/` : '',
      Icon: FaFacebookF,
      type: 'facebook'
    }
  ];

  function handleChange(event) {
    const { name, value } = event.target;

    setForm(previous => ({ ...previous, [name]: value }));
    setStatus('');
  }

  function validateForm(data) {
    if (data.name.length < 3 || data.name.length > 100)
      return 'contactInvalidName';

    if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      return 'contactInvalidEmail';

    if (data.subject.length < 2 || data.subject.length > 200)
      return 'contactInvalidSubject';

    if (data.message.length < 5 || data.message.length > 3000)
      return 'contactInvalidMessage';

    return '';
  }

  function getErrorStatus(error) {
    switch (error?.status) {
      case 0:
        return 'contactNetworkError';

      case 400:
      case 422:
        return 'contactInvalidForm';

      case 429:
        return 'contactRateLimit';

      default:
        return 'contactError';
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submittingRef.current) return;

    setStatus('');

    const data = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim()
    };

    const validationError = validateForm(data);

    if (validationError) {
      setStatus(validationError);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      const response = await requestApi.createContactMessage(data);

      if (response?.success !== true || !response?.id) {
        setStatus('contactUncertain');
        return;
      }

      setForm({ ...emptyContactForm });
      setStatus('contactSuccess');
    } catch (error) {
      setStatus(getErrorStatus(error));
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section className="artist-contact-page">
      <div className="artist-contact-container">

        <div className="artist-contact-heading">
          <span className="artist-contact-eyebrow">BLUE SPARROW · CONTACT</span>
          <h1>{c.contactTitle}</h1>
          <p>{c.contactText}</p>
        </div>

        <div className="artist-contact-grid">

          <div className="artist-contact-form-panel">
            <div className="artist-contact-panel-heading">
              <h2>{c.contactFormTitle}</h2>
              <p>{c.contactFormDescription}</p>
            </div>

            <form className="artist-contact-form" onSubmit={handleSubmit} aria-busy={submitting}>
              <div className="artist-contact-form-row">

                <div className="artist-contact-field">
                  <label htmlFor="contact-name">
                    {c.contactName} <span>*</span>
                  </label>

                  <input id="contact-name" type="text" name="name"
                    value={form.name} onChange={handleChange}
                    placeholder={c.contactNamePlaceholder} autoComplete="name"
                    minLength={3} maxLength={100} disabled={submitting} required/>
                </div>

                <div className="artist-contact-field">
                  <label htmlFor="contact-email">
                    {c.contactEmail} <span>*</span>
                  </label>

                  <input id="contact-email" type="email" name="email"
                    value={form.email} onChange={handleChange}
                    placeholder={c.contactEmailPlaceholder} autoComplete="email"
                    maxLength={254} disabled={submitting} required/>
                </div>

              </div>

              <div className="artist-contact-field">
                <label htmlFor="contact-subject">
                  {c.contactSubject} <span>*</span>
                </label>

                <input id="contact-subject" type="text" name="subject"
                  value={form.subject} onChange={handleChange}
                  placeholder={c.contactSubjectPlaceholder}
                  minLength={2} maxLength={200} disabled={submitting} required/>
              </div>

              <div className="artist-contact-field">
                <label htmlFor="contact-message">
                  {c.contactMessage} <span>*</span>
                </label>

                <textarea id="contact-message" name="message"
                  value={form.message} onChange={handleChange}
                  placeholder={c.contactMessagePlaceholder}
                  rows={6} minLength={5} maxLength={3000}
                  disabled={submitting} required/>
              </div>

              <button type="submit" className="artist-contact-submit"
                disabled={submitting}
                style={submitting ? { opacity: 0.65, cursor: 'not-allowed' } : undefined}>

                <span>{submitting ? c.contactSending : c.contactSend}</span>
                <Send size={18} strokeWidth={1.7}/>
              </button>

              {status && (
                <div className={status === 'contactSuccess'
                  ? 'artist-contact-status'
                  : 'artist-contact-status error'}
                  role={status === 'contactSuccess' ? 'status' : 'alert'}>

                  {c[status] || c.contactError}
                </div>
              )}
            </form>
          </div>

          <aside className="artist-contact-info-panel">
            <div className="artist-contact-info-content">
              <div className="artist-contact-panel-heading">
                <h2>{c.contactInfoTitle}</h2>
                <p>{c.contactInfoDescription}</p>
              </div>

              <div className="artist-contact-social-list">
                {contacts.map(({ name, value, href, Icon, type }) => {
                  const cardContent = (
                    <>
                      <div className={`artist-contact-social-icon ${type}`}>
                        <Icon size={23}/>
                      </div>

                      <div className="artist-contact-social-text">
                        <h3>{name}</h3>
                        <span>{value || c.contactPending}</span>
                      </div>

                      {href && (
                        <ArrowUpRight className="artist-contact-social-arrow"
                          size={19} strokeWidth={1.6}/>
                      )}
                    </>
                  );

                  return href ? (
                    <a key={type} className="artist-contact-social-card"
                      href={href}
                      target={type === 'email' ? undefined : '_blank'}
                      rel={type === 'email' ? undefined : 'noopener noreferrer'}>

                      {cardContent}
                    </a>
                  ) : (
                    <div key={type} className="artist-contact-social-card unavailable">
                      {cardContent}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="artist-contact-signature">
              <span className="artist-contact-quote">{c.contactQuote}</span>
              <strong>blue sparrow</strong>
              <span className="artist-contact-artist-name">Afsana Shamdinli</span>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}

export function TermsPage() {
  const { lang } = useLanguage();
  const c = content[lang] || content.az;

  return (
    <SimpleInfoPage title={c.termsTitle}>
      <div className="legal-block">
        {c.termsText.map((text, index) => (
          <article key={index}>
            <h2>{index + 1}.</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </SimpleInfoPage>
  );
}

export function PrivacyPage() {
  const { lang } = useLanguage();
  const c = content[lang] || content.az;

  return (
    <SimpleInfoPage title={c.privacyTitle}>
      <div className="legal-block">
        {c.privacyText.map((text, index) => (
          <article key={index}>
            <h2>{index + 1}.</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </SimpleInfoPage>
  );
}

export function CommunityPage() {
  const { t } = useLanguage();

  return (
    <SimpleInfoPage title={t('social')} description={t('socialNotice')}>
      <div className="value-grid">
        {[
          [AtSign, 'Instagram'],
          [Globe, 'Facebook'],
          [BriefcaseBusiness, 'LinkedIn']
        ].map(([Icon, name]) => (
          <article key={name}>
            <Icon size={29}/>
            <h3>{name}</h3>
            <p>{t('notAvailable')}</p>
          </article>
        ))}
      </div>
    </SimpleInfoPage>
  );
}

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <SimpleInfoPage title="404" description={t('notFound')}>
      <Link to="/artworks" className="btn btn-terra">
        {t('allArt')}
        <ArrowRight size={17}/>
      </Link>
    </SimpleInfoPage>
  );
}