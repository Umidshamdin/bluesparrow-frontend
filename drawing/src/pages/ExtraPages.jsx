import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Heart,
  ShoppingBag, Search, Palette, Users, ShieldCheck, Mail,
  MapPin, Trash2, FileText, HelpCircle, Sparkles, LockKeyhole
} from 'lucide-react';
import { FaInstagram, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import ArtworkCard from '../components/ArtworkCard/ArtworkCard.jsx';
import { artworks, categories, formatPrice } from '../data/catalog.js';
import { demoArtists } from '../data/demoArtists.js';
import { useDrawing } from '../context/DrawingContext.jsx';
import './ExtraPages.css';

function PageShell({ eyebrow, title, description, children }) {
  return (
    <div className="extra-page">
      <div className="extra-wrap">
        <div className="extra-intro">
          <span className="extra-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="extra-section-heading">
      {eyebrow && <span className="extra-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function EmptyState({ icon: Icon = Search, title, description, link, label }) {
  return (
    <div className="extra-empty">
      <Icon size={42} strokeWidth={1.4} />
      <h2>{title}</h2>
      <p>{description}</p>
      {link && <Link className="extra-btn" to={link}>{label}<ArrowRight size={18} /></Link>}
    </div>
  );
}

export function AboutPage() {
  const values = [
    { icon: Palette, title: 'Sənətə dəyər', description: 'Müxtəlif üslub və kateqoriyalardakı sənət əsərlərinin bir platformada təqdim olunması.' },
    { icon: Users, title: 'Yaradıcı birlik', description: 'Rəssamlarla sənətsevərlər arasında əlaqənin daha əlçatan olması.' },
    { icon: ShieldCheck, title: 'Şəffaf yanaşma', description: 'Əsərlər, qiymətlər və satış şərtləri haqqında aydın məlumat təqdim etmək məqsədi.' },
  ];

  return (
    <PageShell
      eyebrow="DRAWING HAQQINDA"
      title="Sənət insanları birləşdirir."
      description="Drawing sənət əsərlərini kəşf etmək və yaradıcı insanları bir araya gətirmək məqsədilə hazırlanan rəqəmsal platformadır."
    >
      <div className="extra-feature">
        <div>
          <span className="extra-eyebrow">BİZİM FİKRİMİZ</span>
          <h2>Hər əsərin danışdığı fərqli bir hekayə var.</h2>
          <p>
            Portretlərdən mənzərələrə, natürmortlardan abstrakt kompozisiyalara qədər
            sənətin müxtəlif istiqamətlərini əlçatan və zövqlü formada təqdim etmək istəyirik.
          </p>
          <p>
            Platforma hazırda inkişaf mərhələsindədir. Burada göstərilən kolleksiya
            məlumatları ilkin dizayn və funksionallığı nümayiş etdirmək üçündür.
          </p>
          <Link className="extra-btn" to="/artworks">Əsərləri kəşf et <ArrowRight size={18} /></Link>
        </div>
        <div className="extra-feature-art">
          <Palette size={92} strokeWidth={1} />
          <strong>drawing<span>.</span></strong>
          <p>Sənətdən ilham al, sənətlə yaşa.</p>
        </div>
      </div>

      <section className="extra-section">
        <SectionHeading eyebrow="DƏYƏRLƏRİMİZ" title="Nəyə önəm veririk?" />
        <div className="extra-grid extra-grid-3">
          {values.map(({ icon: Icon, title, description }) => (
            <article className="extra-card" key={title}>
              <span className="extra-icon"><Icon size={25} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="extra-cta">
        <div>
          <h2>Yaradıcı dünyanı birlikdə kəşf edək.</h2>
          <p>Rəssam profillərinə bax və ya öz yaradıcılığını platformada təqdim etməyə hazırlaş.</p>
        </div>
        <Link className="extra-btn" to="/artists">Rəssamlar <ArrowUpRight size={18} /></Link>
      </div>
    </PageShell>
  );
}

export function HowItWorksPage() {
  const buyerSteps = [
    { number: '01', title: 'Əsərləri kəşf et', description: 'Kateqoriyalar arasında seçim et, axtarış və qiymət sıralamasından istifadə et.' },
    { number: '02', title: 'Bəyəndiklərini saxla', description: 'Əsərləri bəyənilənlərə əlavə et və seçimlərini səbətdə müqayisə et.' },
    { number: '03', title: 'Əsər haqqında öyrən', description: 'Detail səhifəsində şəkil, təsvir, kateqoriya və nümunə qiymətlə tanış ol.' },
  ];

  const artistSteps = [
    { number: '01', title: 'Məlumatlarını hazırla', description: 'Ad, əlaqə məlumatı, yaradıcılıq istiqaməti və portfolionu müəyyənləşdir.' },
    { number: '02', title: 'Müraciət formasını doldur', description: 'Rəssam müraciəti səhifəsində məlumatları daxil et və brauzerdə qaralama saxla.' },
    { number: '03', title: 'Nəşrə hazırlaş', description: 'Real müraciət təsdiqi və əsərlərin nəşri backend inteqrasiyasından sonra mümkün olacaq.' },
  ];

  return (
    <PageShell
      eyebrow="PLATFORMANIN İŞ PRİNSİPİ"
      title="Necə işləyir?"
      description="Drawing-də sənət əsərlərini kəşf etməyi və rəssam kimi iştirak etməyi sadə addımlarla öyrən."
    >
      <section className="extra-section">
        <SectionHeading eyebrow="SƏNƏTSEVƏRLƏR ÜÇÜN" title="Öz əsərini necə tapırsan?" />
        <div className="extra-grid extra-grid-3">
          {buyerSteps.map((step) => (
            <article className="extra-step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <Link className="extra-text-link" to="/artworks">Bütün əsərlərə bax <ArrowRight size={18} /></Link>
      </section>

      <section className="extra-section">
        <SectionHeading eyebrow="RƏSSAMLAR ÜÇÜN" title="Yaradıcılığını necə təqdim edirsən?" />
        <div className="extra-grid extra-grid-3">
          {artistSteps.map((step) => (
            <article className="extra-step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <Link className="extra-text-link" to="/artist/apply">Rəssam müraciəti <ArrowRight size={18} /></Link>
      </section>

      <div className="extra-note">
        <ShieldCheck size={22} />
        <p>Hazırkı versiyada səbət və bəyənilənlər lokal işləyir. Real satış, ödəniş, sifariş təsdiqi və rəssam müraciətlərinin serverə göndərilməsi hələ aktiv deyil.</p>
      </div>
    </PageShell>
  );
}

export function ArtistsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const filteredArtists = useMemo(() => demoArtists.filter((artist) => {
    const matchesName = `${artist.name} ${artist.specialty}`.toLocaleLowerCase('az')
      .includes(search.trim().toLocaleLowerCase('az'));
    return matchesName && (!category || artist.specialty === category);
  }), [search, category]);

  return (
    <PageShell
      eyebrow="YARADICI İNSANLAR"
      title="Rəssamlar"
      description="Fərqli sənət istiqamətlərini təmsil edən nümunə rəssam profilləri ilə tanış olun."
    >
      <div className="extra-note">
        <Users size={21} />
        <p>Bu mərhələdə rəssam profilləri demo məlumatlarla hazırlanıb və real istifadəçi hesabları deyil.</p>
      </div>

      <div className="extra-filter">
        <div className="extra-input-icon">
          <Search size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rəssam axtar..." aria-label="Rəssam axtar" />
        </div>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="İxtisas üzrə filtr">
          <option value="">Bütün istiqamətlər</option>
          {categories.map((item) => <option key={item.slug} value={item.name}>{item.name}</option>)}
        </select>
        <span>{filteredArtists.length} profil</span>
      </div>

      {filteredArtists.length ? (
        <div className="extra-grid extra-grid-3">
          {filteredArtists.map((artist) => (
            <Link className="extra-artist-card" to={`/artists/${artist.slug}`} key={artist.slug}>
              <div className="extra-artist-cover" style={{ background: artist.color }}>
                <span>{artist.initials}</span>
              </div>
              <div className="extra-artist-content">
                <span className="extra-eyebrow">DEMO PROFİL</span>
                <h2>{artist.name}</h2>
                <p>{artist.specialty}</p>
                <span className="extra-artist-location"><MapPin size={15} /> {artist.location}</span>
                <span className="extra-text-link">Profilə bax <ArrowRight size={17} /></span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="Rəssam tapılmadı" description="Axtarış sözünü və ya kateqoriyanı dəyişdir." />
      )}
    </PageShell>
  );
}

export function ArtistProfilePage() {
  const { slug } = useParams();
  const artist = demoArtists.find((item) => item.slug === slug);
  if (!artist) return <Navigate to="/artists" replace />;

  const category = categories.find((item) => item.name === artist.specialty);
  const examples = artworks.filter((item) => item.category === category?.slug).slice(0, 4);

  return (
    <PageShell eyebrow="RƏSSAM PROFİLİ" title={artist.name} description={`${artist.specialty} · ${artist.location}`}>
      <div className="extra-profile">
        <div className="extra-profile-avatar" style={{ background: artist.color }}>{artist.initials}</div>
        <div>
          <span className="extra-eyebrow">NÜMUNƏ PROFİL</span>
          <h2>{artist.name}</h2>
          <p>{artist.about}</p>
          <div className="extra-inline-actions">
            <Link className="extra-btn" to={`/artworks/${category.slug}`}>{artist.specialty} əsərləri <ArrowRight size={18} /></Link>
            <Link className="extra-btn extra-btn-outline" to="/artists">Digər rəssamlar</Link>
          </div>
        </div>
      </div>

      <section className="extra-section">
        <SectionHeading eyebrow="İLHAM MƏNBƏLƏRİ" title="Bu istiqamətdən seçilmiş əsərlər" description="Aşağıdakı əsərlər rəssama aid deyil; sadəcə eyni kateqoriyadan nümunələrdir." />
        <div className="extra-grid extra-grid-4">
          {examples.map((item) => <ArtworkCard key={item.url} artwork={item} />)}
        </div>
      </section>
    </PageShell>
  );
}

export function ArtistApplyPage() {
  const [feedback, setFeedback] = useState('');
  const [form, setForm] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('drawing_artist_draft')) || {
        name: '', email: '', phone: '', specialty: 'Portret', portfolio: '', bio: ''
      };
    } catch {
      return { name: '', email: '', phone: '', specialty: 'Portret', portfolio: '', bio: '' };
    }
  });

  function update(event) {
    setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
    setFeedback('');
  }

  function saveDraft(event) {
    event.preventDefault();
    try {
      localStorage.setItem('drawing_artist_draft', JSON.stringify(form));
      setFeedback('Məlumatlar yalnız bu brauzerdə qaralama kimi saxlanıldı. Serverə müraciət göndərilməyib.');
    } catch {
      setFeedback('Brauzer yaddaşına yazmaq mümkün olmadı. Məlumatları öz cihazında saxla.');
    }
  }

  return (
    <PageShell
      eyebrow="RƏSSAMLAR ÜÇÜN"
      title="Əsərlərini təqdim etməyə hazırlaş."
      description="Yaradıcılığın haqqında məlumatları daxil et. Hazırda formanı brauzerində qaralama kimi saxlaya bilərsən."
    >
      <div className="extra-form-layout">
        <form className="extra-form-card" onSubmit={saveDraft}>
          <h2>Rəssam müraciəti</h2>
          <p>Məlumatların tam və düzgün olması profilin gələcək yaradılmasını asanlaşdıracaq.</p>

          <div className="extra-field-row">
            <label className="extra-field">
              Ad və soyad
              <input name="name" value={form.name} onChange={update} placeholder="Ad Soyad" required />
            </label>
            <label className="extra-field">
              E-poçt
              <input name="email" type="email" value={form.email} onChange={update} placeholder="example@email.com" required />
            </label>
          </div>

          <div className="extra-field-row">
            <label className="extra-field">
              Telefon
              <input name="phone" type="tel" value={form.phone} onChange={update} placeholder="+994 XX XXX XX XX" />
            </label>
            <label className="extra-field">
              Sənət istiqaməti
              <select name="specialty" value={form.specialty} onChange={update}>
                {categories.map((item) => <option key={item.slug} value={item.name}>{item.name}</option>)}
              </select>
            </label>
          </div>

          <label className="extra-field">
            Portfolio linki
            <input name="portfolio" type="url" value={form.portfolio} onChange={update} placeholder="https://..." />
          </label>

          <label className="extra-field">
            Özün və yaradıcılığın haqqında
            <textarea name="bio" value={form.bio} onChange={update} rows={6} placeholder="Yaradıcılığın, üslubun və təcrübən haqqında yaz..." required minLength={20} />
          </label>

          <button className="extra-btn" type="submit">Qaralamanı saxla <ArrowRight size={18} /></button>
          {feedback && <div className="extra-feedback" role="status">{feedback}</div>}
        </form>

        <aside className="extra-side-panel">
          <span className="extra-icon"><Palette size={26} /></span>
          <h2>Rəssam kimi nələr hazırlaya bilərsən?</h2>
          <p>Gələcək profil və əsər yerləşdirmə mərhələsinə hazırlıq üçün:</p>
          <div className="extra-check-list">
            {['Əsərlərin keyfiyyətli fotoları', 'Əsərlərin adları və təsvirləri', 'Ölçü və texnika məlumatları', 'Qiymət və mövcudluq məlumatları', 'Rəssam haqqında qısa bioqrafiya'].map((item) => (
              <span key={item}><CheckCircle2 size={18} /> {item}</span>
            ))}
          </div>
          <Link className="extra-text-link" to="/how-it-works">Platforma necə işləyir? <ArrowRight size={17} /></Link>
        </aside>
      </div>
    </PageShell>
  );
}

const questions = [
  {
    question: 'Drawing nədir?',
    answer: 'Drawing rəsm əsərlərini kateqoriyalar üzrə kəşf etmək və rəssam profillərini təqdim etmək məqsədilə hazırlanmış platformadır.'
  },
  {
    question: 'Əsərləri necə axtara bilərəm?',
    answer: 'Navbarın axtarış sahəsindən və ya Bütün əsərlər səhifəsinin axtarış və kateqoriya filtrlərindən istifadə edə bilərsən.'
  },
  {
    question: 'Bəyənilənlər necə işləyir?',
    answer: 'Əsərin detail səhifəsində ürək işarəsini seçdikdə əsər bu brauzerin lokal yaddaşına əlavə edilir.'
  },
  {
    question: 'Səbət məlumatları harada saxlanılır?',
    answer: 'Hazırkı demo versiyada səbət yalnız istifadə etdiyin brauzerdə saxlanılır. Digər cihazlara ötürülmür.'
  },
  {
    question: 'Qiymətlər realdır?',
    answer: 'Xeyr. Hazırkı əsərlər və qiymətlər interfeysin nümayişi üçündür. Real satış təklifi sayılmır.'
  },
  {
    question: 'Onlayn ödəniş edə bilərəm?',
    answer: 'Xeyr. Real ödəniş, sifariş təsdiqi və çatdırılma xidmətləri hələ inteqrasiya edilməyib.'
  },
  {
    question: 'Rəssam kimi necə qoşula bilərəm?',
    answer: 'Rəssam müraciəti səhifəsində məlumatlarını daxil edib lokal qaralama saxlaya bilərsən. Real göndəriş API qoşulduqdan sonra mümkün olacaq.'
  },
  {
    question: 'Məhsul və ya əsər məlumatları necə yenilənəcək?',
    answer: 'Backend inteqrasiyasından sonra əsərlər, qiymətlər və profil məlumatları serverdən dinamik gətirilə bilər.'
  },
];

export function FAQPage() {
  return (
    <PageShell eyebrow="DƏSTƏK" title="Tez-tez verilən suallar" description="Platformanın istifadəsi və hazırkı funksiyaları haqqında cavablar.">
      <div className="extra-faq">
        {questions.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary>{item.question}<span>+</span></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
      <div className="extra-cta">
        <div>
          <h2>Başqa sualın var?</h2>
          <p>Əlaqə səhifəsində müraciət mətnini hazırlaya bilərsən.</p>
        </div>
        <Link className="extra-btn" to="/contact">Bizimlə əlaqə <ArrowRight size={18} /></Link>
      </div>
    </PageShell>
  );
}

export function ContactPage() {
  const [feedback, setFeedback] = useState('');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function update(event) {
    setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
    setFeedback('');
  }

  async function prepareMessage(event) {
    event.preventDefault();
    const text = `Ad: ${form.name}\nE-poçt: ${form.email}\nMövzu: ${form.subject}\n\n${form.message}`;

    try {
      await navigator.clipboard.writeText(text);
      setFeedback('Müraciət mətni köçürüldü. Hələ heç bir serverə göndərilməyib.');
    } catch {
      setFeedback('Avtomatik köçürmək mümkün olmadı. Mətni əl ilə köçürə bilərsən.');
    }
  }

  return (
    <PageShell eyebrow="ƏLAQƏ" title="Bizimlə əlaqə" description="Suallarını və təkliflərini paylaşmaq üçün müraciət mətni hazırla.">
      <div className="extra-form-layout">
        <form className="extra-form-card" onSubmit={prepareMessage}>
          <h2>Müraciət forması</h2>
          <p>Göndərmə servisi qoşulmadığı üçün forma hazırda mətni kopyalamaq üçün nəzərdə tutulub.</p>

          <div className="extra-field-row">
            <label className="extra-field">
              Ad və soyad
              <input name="name" value={form.name} onChange={update} required placeholder="Ad Soyad" />
            </label>
            <label className="extra-field">
              E-poçt
              <input name="email" type="email" value={form.email} onChange={update} required placeholder="example@email.com" />
            </label>
          </div>

          <label className="extra-field">
            Mövzu
            <input name="subject" value={form.subject} onChange={update} required placeholder="Müraciətin mövzusu" />
          </label>

          <label className="extra-field">
            Mesaj
            <textarea name="message" value={form.message} onChange={update} required rows={7} minLength={10} placeholder="Mesajını yaz..." />
          </label>

          <button className="extra-btn" type="submit">Müraciət mətnini köçür <FileText size={18} /></button>
          {feedback && <div className="extra-feedback" role="status">{feedback}</div>}
        </form>

        <aside className="extra-side-panel">
          <span className="extra-icon"><Mail size={25} /></span>
          <h2>Əlaqə məlumatları</h2>
          <p>Rəsmi əlaqə ünvanı və dəstək kanalları hələ təyin edilməyib. Bu səbəbdən səhifə real göndəriş həyata keçirmir.</p>
          <Link className="extra-text-link" to="/faq">Suallar və cavablar <ArrowRight size={17} /></Link>
        </aside>
      </div>
    </PageShell>
  );
}

export function TermsPage() {
  return (
    <PageShell eyebrow="HÜQUQİ MƏLUMAT" title="İstifadə şərtləri" description="Drawing platformasının ilkin nümayiş versiyası üçün məlumatlandırıcı şərtlər.">
      <div className="extra-legal">
        <div className="extra-note"><FileText size={22} /><p>Bu mətn hüquqi cəhətdən təsdiqlənmiş yekun istifadə şərtləri deyil. Sayt ictimai istifadəyə açılmazdan əvvəl hüquqi baxımdan yoxlanılmalıdır.</p></div>
        <h2>1. Platformanın məqsədi</h2>
        <p>Drawing sənət əsərlərinin təqdim edilməsi və istifadəçilərin sənət kolleksiyaları ilə tanış olması üçün hazırlanır.</p>
        <h2>2. Demo məlumatlar</h2>
        <p>Mövcud əsərlər, qiymətlər və rəssam profilləri nümunə xarakterlidir. Real satış və ya mülkiyyət təklifi təşkil etmir.</p>
        <h2>3. İstifadəçi davranışı</h2>
        <p>İstifadə zamanı qanunvericiliyə, müəllif hüquqlarına və digər şəxslərin hüquqlarına hörmət edilməlidir.</p>
        <h2>4. Sifariş və ödəniş</h2>
        <p>Hazırkı versiya real sifariş və ödəniş qəbul etmir. Səbət yalnız brauzer yaddaşında saxlanan nümunə funksiyadır.</p>
        <h2>5. Əqli mülkiyyət</h2>
        <p>Əsər şəkillərinin və digər materialların istifadəsi müvafiq hüquq sahiblərinin icazə və lisenziya şərtlərinə uyğun olmalıdır.</p>
        <h2>6. Dəyişikliklər</h2>
        <p>Platformanın funksionallığı dəyişdikcə yekun şərtlər ayrıca müəyyənləşdirilməli və istifadəçilərə təqdim olunmalıdır.</p>
      </div>
    </PageShell>
  );
}

export function PrivacyPage() {
  return (
    <PageShell eyebrow="MƏXFİLİK" title="Məxfilik siyasəti" description="Demo versiyada məlumatların necə istifadə olunduğu haqqında məlumat.">
      <div className="extra-legal">
        <div className="extra-note"><LockKeyhole size={22} /><p>Bu, ilkin demo üçün izahlı mətndir. Yekun məxfilik siyasəti real server, analitika və ödəniş inteqrasiyalarına uyğun hazırlanmalıdır.</p></div>
        <h2>1. Lokal yaddaş</h2>
        <p>Seçilmiş əsərlər, səbət və demo profil məlumatları brauzerin localStorage yaddaşında saxlanılır.</p>
        <h2>2. Demo hesab</h2>
        <p>Demo rejim yalnız daxil edilmiş ad və e-poçt ünvanını brauzerdə saxlayır. Bu, real autentifikasiya deyil və təhlükəsiz istifadəçi hesabı yaratmır.</p>
        <h2>3. Müraciət formaları</h2>
        <p>Rəssam müraciəti qaralama kimi lokal saxlanılır. Əlaqə forması mesajı köçürməyə imkan verir və avtomatik olaraq serverə göndərmir.</p>
        <h2>4. Xarici şəkil mənbələri</h2>
        <p>Əsər şəkilləri xarici mənbələrdən yüklənə bilər. Bu mənbələrə şəkil sorğuları göndərilir və onların ayrıca məxfilik qaydaları ola bilər.</p>
        <h2>5. Məlumatların silinməsi</h2>
        <p>Demo məlumatlarını brauzerin sayt yaddaşını təmizləməklə silmək mümkündür. Səbət və bəyənilənləri səhifələrində ayrıca idarə etmək olar.</p>
        <h2>6. Gələcək inteqrasiyalar</h2>
        <p>Real istifadəçi hesabları, sifarişlər və əlaqə xidmətləri tətbiq edilərsə, məlumatların emalı haqqında əlavə açıqlamalar təqdim olunmalıdır.</p>
      </div>
    </PageShell>
  );
}

export function CommunityPage() {
  const channels = [
    { name: 'Instagram', Icon: FaInstagram, description: 'Sənət əsərləri və vizual yeniliklər üçün nəzərdə tutulan sosial kanal.' },
    { name: 'Facebook', Icon: FaFacebookF, description: 'Platforma xəbərləri və ictimai paylaşımlar üçün nəzərdə tutulan kanal.' },
    { name: 'LinkedIn', Icon: FaLinkedinIn, description: 'Peşəkar əlaqələr və yaradıcı əməkdaşlıq üçün nəzərdə tutulan kanal.' },
  ];

  return (
    <PageShell eyebrow="İCMAMIZ" title="Sosial şəbəkələr" description="Drawing-in sosial platformalarda təqdim olunması üçün nəzərdə tutulan kanallar.">
      <div className="extra-note"><ShieldCheck size={22} /><p>Rəsmi sosial hesabların ünvanları hələ təqdim edilməyib. Buna görə səhv və ya başqa şəxsə aid profillərə yönləndirmirik.</p></div>
      <div className="extra-grid extra-grid-3">
        {channels.map(({ name, Icon, description }) => (
          <article className="extra-card" key={name}>
            <span className="extra-icon"><Icon size={26} /></span>
            <h3>{name}</h3>
            <p>{description}</p>
            <span className="extra-muted">Rəsmi bağlantı gözlənilir</span>
          </article>
        ))}
      </div>
      <div className="extra-cta">
        <div><h2>Sənət dünyasını kəşf et.</h2><p>Platformanın mövcud rəsm kolleksiyalarına bax.</p></div>
        <Link className="extra-btn" to="/artworks">Bütün əsərlər <ArrowRight size={18} /></Link>
      </div>
    </PageShell>
  );
}

export function FavoritesPage() {
  const { favoriteArtworks, toggleFavorite, addToCart, isInCart } = useDrawing();

  return (
    <PageShell eyebrow="SEÇİLMİŞ ƏSƏRLƏR" title="Bəyənilənlər" description="Sevdiyin sənət əsərlərini bir yerdə saxla.">
      {!favoriteArtworks.length ? (
        <EmptyState icon={Heart} title="Bəyənilənlər siyahısı boşdur" description="Detail səhifəsində ürək işarəsinə klikləyərək əsərləri burada topla." link="/artworks" label="Əsərləri kəşf et" />
      ) : (
        <>
          <div className="extra-list-heading">{favoriteArtworks.length} bəyənilmiş əsər</div>
          <div className="extra-grid extra-grid-4">
            {favoriteArtworks.map((artwork) => (
              <div className="extra-saved-card" key={artwork.url}>
                <ArtworkCard artwork={artwork} />
                <div className="extra-saved-actions">
                  <button type="button" onClick={() => addToCart(artwork)} disabled={isInCart(artwork)}>
                    <ShoppingBag size={16} /> {isInCart(artwork) ? 'Səbətdədir' : 'Səbətə əlavə et'}
                  </button>
                  <button type="button" aria-label="Bəyənilənlərdən çıxar" onClick={() => toggleFavorite(artwork)}>
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </PageShell>
  );
}

export function CartPage() {
  const { cartArtworks, cartTotal, removeFromCart, clearCart } = useDrawing();

  return (
    <PageShell eyebrow="SEÇDİYİN ƏSƏRLƏR" title="Səbət" description="Seçdiyin əsərlərə bax və ümumi məbləği nəzərdən keçir.">
      {!cartArtworks.length ? (
        <EmptyState icon={ShoppingBag} title="Səbətin boşdur" description="Bəyəndiyin sənət əsərlərini detail səhifəsindən səbətə əlavə edə bilərsən." link="/artworks" label="Əsərlərə bax" />
      ) : (
        <div className="extra-checkout-layout">
          <div className="extra-cart-items">
            {cartArtworks.map((artwork) => (
              <article className="extra-cart-item" key={artwork.url}>
                <Link to={artwork.url}><img src={artwork.image} alt={artwork.title} loading="lazy" /></Link>
                <div>
                  <span className="extra-eyebrow">{artwork.categoryName}</span>
                  <Link className="extra-cart-title" to={artwork.url}>{artwork.title}</Link>
                  <p>{artwork.description}</p>
                  <strong>{formatPrice(artwork.price)}</strong>
                </div>
                <button type="button" className="extra-remove" aria-label={`${artwork.title} — səbətdən çıxar`} onClick={() => removeFromCart(artwork)}>
                  <Trash2 size={19} />
                </button>
              </article>
            ))}
            <button type="button" className="extra-text-link extra-clear" onClick={clearCart}>
              <Trash2 size={17} /> Səbəti təmizlə
            </button>
          </div>

          <aside className="extra-summary">
            <h2>Səbət xülasəsi</h2>
            <div><span>Əsər sayı</span><strong>{cartArtworks.length}</strong></div>
            <div><span>Aralıq məbləğ</span><strong>{formatPrice(cartTotal)}</strong></div>
            <div className="extra-summary-total"><span>Ümumi</span><strong>{formatPrice(cartTotal)}</strong></div>
            <Link className="extra-btn extra-btn-wide" to="/checkout">Sifariş xülasəsinə keç <ArrowRight size={18} /></Link>
            <p>Hazırkı versiyada real alış və ödəniş həyata keçirilmir.</p>
          </aside>
        </div>
      )}
    </PageShell>
  );
}

export function CheckoutPage() {
  const { cartArtworks, cartTotal } = useDrawing();

  if (!cartArtworks.length) return <Navigate to="/cart" replace />;

  return (
    <PageShell eyebrow="SİFARİŞ" title="Sifariş xülasəsi" description="Seçdiyin əsərləri və qiymətləri nəzərdən keçir.">
      <div className="extra-checkout-layout">
        <div className="extra-form-card">
          <h2>Seçilmiş əsərlər</h2>
          {cartArtworks.map((artwork) => (
            <div className="extra-order-row" key={artwork.url}>
              <Link to={artwork.url}>{artwork.title}</Link>
              <strong>{formatPrice(artwork.price)}</strong>
            </div>
          ))}
          <div className="extra-note">
            <ShieldCheck size={22} />
            <p>Bu səhifə yalnız sifariş xülasəsini göstərir. Ödəniş məlumatları toplanmır, sifariş serverə göndərilmir və heç bir ödəniş tutulmur.</p>
          </div>
          <Link className="extra-btn extra-btn-outline" to="/cart"><ArrowLeft size={18} /> Səbətə qayıt</Link>
        </div>
        <aside className="extra-summary">
          <h2>Ümumi məbləğ</h2>
          <div><span>Əsər sayı</span><strong>{cartArtworks.length}</strong></div>
          <div className="extra-summary-total"><span>Yekun</span><strong>{formatPrice(cartTotal)}</strong></div>
          <p>Qiymətlər demo xarakterlidir. Real sifariş üçün backend və ödəniş sistemi tələb olunur.</p>
        </aside>
      </div>
    </PageShell>
  );
}

export function DemoAuthPage({ mode = 'login' }) {
  const navigate = useNavigate();
  const { demoUser, startDemoSession } = useDrawing();
  const isRegister = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (demoUser) return <Navigate to="/account" replace />;

  function enterDemo(event) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const displayName = isRegister ? name.trim() : cleanEmail.split('@')[0];

    startDemoSession({ name: displayName, email: cleanEmail, isDemo: true });
    navigate('/account');
  }

  return (
    <PageShell
      eyebrow="İSTİFADƏÇİ HESABI"
      title={isRegister ? 'Qeydiyyat' : 'Daxil ol'}
      description="Real autentifikasiya qoşulana qədər platformanın hesab interfeysini demo rejimdə yoxlaya bilərsən."
    >
      <div className="extra-auth">
        <form className="extra-form-card" onSubmit={enterDemo}>
          <h2>{isRegister ? 'Demo profil yarat' : 'Demo rejimdə davam et'}</h2>
          <p>Bu, real hesab girişi deyil. Parol tələb edilmir və serverdə istifadəçi hesabı yaradılmır.</p>

          {isRegister && (
            <label className="extra-field">
              Ad və soyad
              <input value={name} onChange={(event) => setName(event.target.value)} required placeholder="Ad Soyad" />
            </label>
          )}

          <label className="extra-field">
            E-poçt
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="example@email.com" />
          </label>

          <button className="extra-btn extra-btn-wide" type="submit">
            Demo hesabı aç <ArrowRight size={18} />
          </button>

          <p className="extra-auth-switch">
            {isRegister ? 'Artıq demo profilin var?' : 'Yeni demo profil yaratmaq istəyirsən?'}
            <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Daxil ol' : 'Qeydiyyat'}</Link>
          </p>
        </form>
      </div>
    </PageShell>
  );
}

export function AccountPage() {
  const { demoUser, endDemoSession, favorites, cart } = useDrawing();
  const navigate = useNavigate();

  if (!demoUser) return <Navigate to="/login" replace />;

  function logout() {
    endDemoSession();
    navigate('/login');
  }

  return (
    <PageShell eyebrow="ŞƏXSİ KABİNET" title="Hesabım" description="Demo profil məlumatların və saxladığın əsərlər.">
      <div className="extra-account">
        <div className="extra-account-avatar">{demoUser.name.charAt(0).toUpperCase()}</div>
        <h2>{demoUser.name}</h2>
        <p>{demoUser.email}</p>
        <span className="extra-demo-label">Demo hesab — real autentifikasiya deyil</span>
      </div>

      <div className="extra-grid extra-grid-3">
        <Link className="extra-card extra-card-link" to="/favorites">
          <span className="extra-icon"><Heart size={25} /></span>
          <h3>Bəyənilənlər</h3>
          <p>{favorites.length} seçilmiş əsər</p>
          <span className="extra-text-link">Bax <ArrowRight size={17} /></span>
        </Link>

        <Link className="extra-card extra-card-link" to="/cart">
          <span className="extra-icon"><ShoppingBag size={25} /></span>
          <h3>Səbət</h3>
          <p>{cart.length} əsər</p>
          <span className="extra-text-link">Bax <ArrowRight size={17} /></span>
        </Link>

        <Link className="extra-card extra-card-link" to="/artworks">
          <span className="extra-icon"><Palette size={25} /></span>
          <h3>Əsərlər</h3>
          <p>Yeni əsərləri kəşf et</p>
          <span className="extra-text-link">Kəşf et <ArrowRight size={17} /></span>
        </Link>
      </div>

      <button type="button" className="extra-btn extra-btn-outline extra-logout" onClick={logout}>
        Demo hesabdan çıx
      </button>
    </PageShell>
  );
}
