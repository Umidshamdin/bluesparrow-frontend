import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  ArrowRight, ArrowLeft, Mail, ShieldCheck,
  CheckCircle2, RefreshCw, X, CalendarDays
} from 'lucide-react';
import { authApi } from '../services/authApi.js';
import './ArtistRegistrationPage.css';

const initialForm = {
  firstName: '',
  lastName: '',
  birthDate: '',
  email: '',
  phoneNumber: '',
};

const today = new Date();
const maxBirthDate = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0'),
].join('-');

function getErrorMessage(error) {
  if (error.status === 409) {
    return 'Bu e-poçt ilə artıq qeydiyyat mövcuddur.';
  }

  if (error.status === 429) {
    return 'Çox sayda sorğu göndərilib. Bir qədər sonra yenidən yoxlayın.';
  }

  const message = error.message || '';

  if (message.includes('Invalid verification code')) {
    return 'Daxil etdiyiniz təsdiq kodu yanlışdır.';
  }

  if (message.includes('expired or already used')) {
    return 'Kodun vaxtı bitib və ya artıq istifadə olunub. Yeni kod istəyin.';
  }

  if (message.includes('Invalid account state')) {
    return 'Bu hesab hazırda e-poçt təsdiqi mərhələsində deyil.';
  }

  if (message.includes('Invalid birth date')) {
    return 'Doğum tarixi düzgün deyil.';
  }

  if (message.includes('Too many invalid code attempts')) {
    return 'Yanlış kod cəhdlərinin limiti dolub. Yeni kod istəyin.';
  }

  return message || 'Əməliyyat zamanı xəta baş verdi.';
}

export default function ArtistRegistrationPage() {
  const navigate = useNavigate();
  const modalButtonRef = useRef(null);

  const [form, setForm] = useState(initialForm);
  const [stage, setStage] = useState('register');
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [code, setCode] = useState('');
  const [resendSeconds, setResendSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showPendingModal, setShowPendingModal] = useState(false);

  useEffect(() => {
    if (stage !== 'verify' || resendSeconds <= 0) return;

    const timer = window.setTimeout(() => {
      setResendSeconds((seconds) => Math.max(0, seconds - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [stage, resendSeconds]);

  useEffect(() => {
    if (showPendingModal) {
      modalButtonRef.current?.focus();
    }
  }, [showPendingModal]);

  function updateForm(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  }

  async function handleRegister(event) {
    event.preventDefault();
    if (loading) return;

    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    const email = form.email.trim().toLowerCase();
    const phoneNumber = form.phoneNumber.trim();

    if (firstName.length < 2 || lastName.length < 2) {
      setError('Ad və soyad ən azı 2 simvol olmalıdır.');
      return;
    }

    if (!form.birthDate || form.birthDate > maxBirthDate || form.birthDate < '1900-01-01') {
      setError('Düzgün doğum tarixi seçin.');
      return;
    }

    if (!/^\+?[0-9 ()-]{9,22}$/.test(phoneNumber)) {
      setError('Telefon nömrəsini düzgün daxil edin. Məsələn: +994501234567.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      const response = await authApi.registerArtist({
        firstName,
        lastName,
        birthDate: form.birthDate,
        email,
        phoneNumber,
      });

      setRegisteredEmail(response?.email || email);
      setCode('');
      setResendSeconds(60);
      setStage('verify');
      setSuccessMessage('Təsdiq kodu yaradıldı. E-poçtunuza göndərilən 6 rəqəmli kodu daxil edin.');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(event) {
    event.preventDefault();
    if (loading) return;

    if (!/^\d{6}$/.test(code)) {
      setError('6 rəqəmli təsdiq kodunu daxil edin.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      const response = await authApi.verifyEmail(registeredEmail, code);

      if (response?.status === 'Pending') {
        setShowPendingModal(true);
      } else {
        setError('Serverdən gözlənilməyən cavab alındı.');
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (loading || resendSeconds > 0) return;

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      await authApi.resendCode(registeredEmail);
      setResendSeconds(60);
      setCode('');
      setSuccessMessage('Kod sorğusu qəbul edildi. Hesabınız uyğundursa, yeni kod göndəriləcək.');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  function closePendingModal() {
    setShowPendingModal(false);
    navigate('/');
  }

  return (
    <div className="artist-registration-page">
      <div className="artist-registration-container">
        <Link className="artist-registration-back" to="/">
          <ArrowLeft size={17} />
          Ana səhifəyə qayıt
        </Link>

        <div className="artist-registration-layout">
          <div className="artist-registration-side">
            <span className="artist-registration-eyebrow">DRAWING RƏSSAMLAR ÜÇÜN</span>
            <h1>
              Sənətini paylaş,
              <em> ilhamını dünyaya çatdır.</em>
            </h1>

            <p>
              Drawing platformasında rəssam kimi qeydiyyatdan keç,
              e-poçtunu təsdiqlə və administratorun təsdiqindən sonra
              öz əsərlərini yerləşdirməyə başla.
            </p>

            <div className="artist-registration-steps">
              <div className={stage === 'register' ? 'active' : 'completed'}>
                <span>{stage === 'register' ? '01' : <CheckCircle2 size={19} />}</span>
                <div>
                  <strong>Qeydiyyat məlumatları</strong>
                  <small>Şəxsi və əlaqə məlumatlarını daxil et</small>
                </div>
              </div>

              <div className={stage === 'verify' ? 'active' : ''}>
                <span>02</span>
                <div>
                  <strong>E-poçt təsdiqi</strong>
                  <small>6 rəqəmli təsdiq kodunu daxil et</small>
                </div>
              </div>

              <div>
                <span>03</span>
                <div>
                  <strong>Administrator təsdiqi</strong>
                  <small>Hesabının yoxlanılmasını gözlə</small>
                </div>
              </div>
            </div>
          </div>

          <div className="artist-registration-card">
            {stage === 'register' ? (
              <>
                <div className="artist-registration-card-heading">
                  <span className="artist-registration-icon">
                    <ShieldCheck size={25} />
                  </span>
                  <span className="artist-registration-eyebrow">ADDIM 01 / 03</span>
                  <h2>Rəssam qeydiyyatı</h2>
                  <p>Qeydiyyatdan keçmək üçün aşağıdakı məlumatları doldurun.</p>
                </div>

                <form onSubmit={handleRegister}>
                  <div className="artist-registration-fields">
                    <label>
                      Ad <span>*</span>
                      <input
                        type="text"
                        name="firstName"
                        value={form.firstName}
                        onChange={updateForm}
                        placeholder="Adınız"
                        autoComplete="given-name"
                        minLength={2}
                        maxLength={90}
                        required
                      />
                    </label>

                    <label>
                      Soyad <span>*</span>
                      <input
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={updateForm}
                        placeholder="Soyadınız"
                        autoComplete="family-name"
                        minLength={2}
                        maxLength={90}
                        required
                      />
                    </label>

                    <label className="artist-registration-full">
                      Doğum tarixi <span>*</span>
                      <div className="artist-registration-date">
                        <CalendarDays size={19} />
                        <input
                          type="date"
                          name="birthDate"
                          value={form.birthDate}
                          onChange={updateForm}
                          min="1900-01-01"
                          max={maxBirthDate}
                          autoComplete="bday"
                          required
                        />
                      </div>
                    </label>

                    <label className="artist-registration-full">
                      E-poçt ünvanı <span>*</span>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={updateForm}
                        placeholder="example@gmail.com"
                        autoComplete="email"
                        maxLength={256}
                        required
                      />
                    </label>

                    <label className="artist-registration-full">
                      Telefon nömrəsi <span>*</span>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={form.phoneNumber}
                        onChange={updateForm}
                        placeholder="+994501234567"
                        autoComplete="tel"
                        required
                      />
                    </label>
                  </div>

                  {error && <div className="artist-registration-error" role="alert">{error}</div>}

                  <button
                    type="submit"
                    className="artist-registration-submit"
                    disabled={loading}
                  >
                    {loading ? 'Göndərilir...' : 'Qeydiyyatdan keç'}
                    {!loading && <ArrowRight size={19} />}
                  </button>
                </form>

                <p className="artist-registration-footnote">
                  Qeydiyyat tamamlandıqdan sonra e-poçtunuzu təsdiqləmək tələb olunur.
                  Hesab administrator tərəfindən təsdiqlənmədən elan yerləşdirmək mümkün deyil.
                </p>
              </>
            ) : (
              <>
                <div className="artist-registration-card-heading">
                  <span className="artist-registration-icon">
                    <Mail size={25} />
                  </span>
                  <span className="artist-registration-eyebrow">ADDIM 02 / 03</span>
                  <h2>E-poçt təsdiqi</h2>
                  <p>
                    <strong>{registeredEmail}</strong> ünvanına göndərilən
                    6 rəqəmli kodu daxil edin.
                  </p>
                </div>

                <form onSubmit={handleVerify}>
                  <label className="artist-registration-code-label" htmlFor="artist-verification-code">
                    Təsdiq kodu
                  </label>

                  <input
                    id="artist-verification-code"
                    className="artist-registration-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="000000"
                    maxLength={6}
                    value={code}
                    onChange={(event) => {
                      setCode(event.target.value.replace(/\D/g, '').slice(0, 6));
                      setError('');
                    }}
                    aria-label="6 rəqəmli təsdiq kodu"
                    autoFocus
                    required
                  />

                  <p className="artist-registration-code-hint">
                    Kod 10 dəqiqə ərzində etibarlıdır.
                  </p>

                  {error && <div className="artist-registration-error" role="alert">{error}</div>}

                  {successMessage && (
                    <div className="artist-registration-success" role="status">
                      {successMessage}
                    </div>
                  )}

                  <button
                    className="artist-registration-submit"
                    type="submit"
                    disabled={loading || code.length !== 6}
                  >
                    {loading ? 'Yoxlanılır...' : 'E-poçtu təsdiqlə'}
                    {!loading && <ArrowRight size={19} />}
                  </button>
                </form>

                <div className="artist-registration-resend">
                  <span>Kod gəlməyib?</span>
                  <button
                    type="button"
                    disabled={loading || resendSeconds > 0}
                    onClick={handleResend}
                  >
                    <RefreshCw size={15} />
                    {resendSeconds > 0
                      ? `Yenidən göndər (${resendSeconds}s)`
                      : 'Kodu yenidən göndər'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {showPendingModal && (
        <div className="artist-registration-modal-overlay">
          <div
            className="artist-registration-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="artist-pending-title"
            aria-describedby="artist-pending-description"
          >
            <span className="artist-registration-modal-icon">
              <CheckCircle2 size={39} strokeWidth={1.6} />
            </span>

            <span className="artist-registration-eyebrow">E-POÇT TƏSDİQLƏNDİ</span>

            <h2 id="artist-pending-title">
              Administratorun təsdiqini gözləyin
            </h2>

            <p id="artist-pending-description">
              E-poçt ünvanınız uğurla təsdiqləndi və müraciətiniz
              administratorun yoxlamasına təqdim edildi.
              Hesabınız təsdiqləndikdən sonra e-poçt ünvanınıza
              bildiriş göndəriləcək.
            </p>

            <div className="artist-registration-pending-status">
              <span />
              Müraciətin statusu: Təsdiq gözləyir
            </div>

            <button
              ref={modalButtonRef}
              type="button"
              className="artist-registration-submit"
              onClick={closePendingModal}
            >
              Ana səhifəyə qayıt
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
