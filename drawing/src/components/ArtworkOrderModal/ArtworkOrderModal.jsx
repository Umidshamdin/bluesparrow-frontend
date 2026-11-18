import { useEffect, useId, useRef, useState } from 'react';
import {
  X, UserRound, Mail, Phone, MapPin, ShoppingBag, Send,
  LoaderCircle, CheckCircle2, AlertCircle
} from 'lucide-react';
import './ArtworkOrderModal.css';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { requestApi } from '../../services/requestApi.js';
import { imageUrl } from '../../services/api.js';

const translations = {
  az: {
    title: 'Əsəri sifariş et',
    fullName: 'Ad və soyad',
    fullNamePlaceholder: 'Adınızı və soyadınızı daxil edin',
    email: 'E-poçt',
    emailPlaceholder: 'E-poçt ünvanınızı daxil edin',
    whatsApp: 'WhatsApp nömrəsi',
    whatsAppPlaceholder: '+994 XX XXX XX XX',
    address: 'Ünvan',
    addressPlaceholder: 'Tam ünvanınızı daxil edin...',
    note: 'Qeyd: Sifarişi tamamladıqdan sonra sizinlə ən qısa zamanda əlaqə saxlanılacaq.',
    send: 'Sifarişi göndər',
    sending: 'Göndərilir...',
    close: 'Bağla',
    cancel: 'Ləğv et',
    successTitle: 'Sifarişiniz qəbul edildi!',
    successDescription: 'Sifariş müraciətiniz uğurla göndərildi. Tezliklə sizinlə əlaqə saxlayacağıq.',
    orderNumber: 'Sifariş nömrəsi',
    error: 'Sifariş göndərilərkən xəta baş verdi. Yenidən cəhd edin.',
    networkError: 'Serverlə əlaqə yaratmaq mümkün olmadı.',
    uncertainError: 'Sifarişin qəbul edildiyini təsdiqləmək mümkün olmadı.',
    conflictError: 'Əsər artıq satışda olmaya bilər və ya bu əsər üçün gözləyən sifarişiniz mövcuddur.',
    notFound: 'Sifariş etmək istədiyiniz əsər tapılmadı.',
    rateLimit: 'Çox sayda müraciət göndərilib. Bir qədər sonra yenidən cəhd edin.',
    invalidName: 'Ad və soyad minimum 3 simvoldan ibarət olmalıdır.',
    invalidEmail: 'Düzgün e-poçt ünvanı daxil edin.',
    invalidPhone: 'Düzgün WhatsApp nömrəsi daxil edin.',
    invalidAddress: 'Ünvan minimum 5 simvoldan ibarət olmalıdır.'
  },
  en: {
    title: 'Order artwork',
    fullName: 'Full name',
    fullNamePlaceholder: 'Enter your full name',
    email: 'Email',
    emailPlaceholder: 'Enter your email address',
    whatsApp: 'WhatsApp number',
    whatsAppPlaceholder: '+994 XX XXX XX XX',
    address: 'Address',
    addressPlaceholder: 'Enter your full address...',
    note: 'Note: After you complete the order, we will contact you as soon as possible.',
    send: 'Submit order',
    sending: 'Submitting...',
    close: 'Close',
    cancel: 'Cancel',
    successTitle: 'Your order has been received!',
    successDescription: 'Your order request was submitted successfully. We will contact you soon.',
    orderNumber: 'Order number',
    error: 'An error occurred while submitting your order. Please try again.',
    networkError: 'Unable to connect to the server.',
    uncertainError: 'We could not confirm whether your order was received.',
    conflictError: 'The artwork may no longer be available, or you already have a pending order for it.',
    notFound: 'The requested artwork could not be found.',
    rateLimit: 'Too many requests. Please try again later.',
    invalidName: 'Full name must contain at least 3 characters.',
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid WhatsApp number.',
    invalidAddress: 'Address must contain at least 5 characters.'
  }
};

const initialForm = {
  fullName: '',
  email: '',
  whatsAppNumber: '',
  address: ''
};

export default function ArtworkOrderModal({ artwork, onClose }) {
  const { lang } = useLanguage();
  const text = translations[lang] || translations.az;

  const dialogRef = useRef(null);
  const fullNameRef = useRef(null);
  const successButtonRef = useRef(null);
  const submittingRef = useRef(false);
  const mountedRef = useRef(false);

  const titleId = useId();
  const descriptionId = useId();

  const [form, setForm] = useState({ ...initialForm });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState(null);
  const [imageFailed, setImageFailed] = useState(false);

  const artworkImage = artwork?.imageUrl ||
    artwork?.coverImageUrl ||
    artwork?.primaryImageUrl ||
    artwork?.thumbnailUrl ||
    artwork?.imageUrls?.[0] ||
    '';

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    mountedRef.current = true;
    document.body.style.overflow = 'hidden';

    if (dialog && !dialog.open) dialog.showModal();
    fullNameRef.current?.focus({ preventScroll: true });

    return () => {
      mountedRef.current = false;
      document.body.style.overflow = previousOverflow;
      if (dialog?.open) dialog.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (result) successButtonRef.current?.focus({ preventScroll: true });
  }, [result]);

  useEffect(() => {
    setImageFailed(false);
  }, [artworkImage]);

  function closeModal() {
    if (submittingRef.current) return;
    onClose?.();
  }

  function handleCancel(event) {
    event.preventDefault();
    closeModal();
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) closeModal();
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: '' }));
    setServerError('');
  }

  function validate() {
    const nextErrors = {};
    const fullName = form.fullName.trim();
    const email = form.email.trim();
    const phone = form.whatsAppNumber.trim();
    const address = form.address.trim();
    const normalizedPhone = phone.replace(/[ ()-]/g, '');

    if (fullName.length < 3 || fullName.length > 180)
      nextErrors.fullName = text.invalidName;

    if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 256))
      nextErrors.email = text.invalidEmail;

    if (!/^\+?[0-9]{8,15}$/.test(normalizedPhone) || phone.length > 25)
      nextErrors.whatsAppNumber = text.invalidPhone;

    if (address.length < 5 || address.length > 300)
      nextErrors.address = text.invalidAddress;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function getServerError(error) {
    switch (error.status) {
      case 0: return text.networkError;
      case 404: return text.notFound;
      case 409: return text.conflictError;
      case 429: return text.rateLimit;
      default: return text.error;
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submittingRef.current || result) return;

    setServerError('');

    if (!validate()) return;

    if (!artwork?.id) {
      setServerError(text.notFound);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      const response = await requestApi.createArtworkOrder({
        artworkId: artwork.id,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        whatsAppNumber: form.whatsAppNumber.trim().replace(/[ ()-]/g, ''),
        address: form.address.trim()
      });

      if (!mountedRef.current) return;

      if (!response?.orderId) {
        setServerError(text.uncertainError);
        return;
      }

      setResult(response);
      setForm({ ...initialForm });
      setErrors({});
    } catch (error) {
      if (mountedRef.current) setServerError(getServerError(error));
    } finally {
      submittingRef.current = false;
      if (mountedRef.current) setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="bs-order-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className="bs-order-modal">
        <button
          type="button"
          className="bs-order-close"
          onClick={closeModal}
          aria-label={text.close}
          title={text.close}
          disabled={submitting}
        >
          <X size={23} strokeWidth={1.6}/>
        </button>

        {result ? (
          <div className="bs-order-success">
            <div className="bs-order-success-icon">
              <CheckCircle2 size={45} strokeWidth={1.5}/>
            </div>

            <h2 id={titleId}>{text.successTitle}</h2>
            <p id={descriptionId} role="status">{text.successDescription}</p>

            <div className="bs-order-reference">
              <span>{text.orderNumber}</span>
              <strong>#{result.orderId}</strong>
            </div>

            <button ref={successButtonRef} type="button" className="bs-order-submit" onClick={closeModal}>
              {text.close}
            </button>
          </div>
        ) : (
          <>
            <div className="bs-order-header">
              <div className="bs-order-header-icon">
                <ShoppingBag size={28} strokeWidth={1.5}/>
              </div>

              <h2 id={titleId}>{text.title}</h2>
            </div>

            <div className="bs-order-artwork">
              <div className="bs-order-artwork-image">
                {artworkImage && !imageFailed ? (
                  <img
                    src={imageUrl(artworkImage)}
                    alt={artwork?.title || ''}
                    onError={() => setImageFailed(true)}
                  />
                ) : (
                  <ShoppingBag size={25} strokeWidth={1.3}/>
                )}
              </div>

              <div className="bs-order-artwork-info">
                <strong>{artwork?.title}</strong>
                <span>{artwork?.artist?.name || 'Afsana Shamdinli'}</span>
              </div>
            </div>

            <form className="bs-order-form" onSubmit={handleSubmit} aria-busy={submitting} noValidate>
              <div className="bs-order-field">
                <label htmlFor="bs-order-fullname">
                  {text.fullName}
                  <span>*</span>
                </label>

                <div className={`bs-order-input-wrap${errors.fullName ? ' has-error' : ''}`}>
                  <UserRound size={19} strokeWidth={1.5} aria-hidden="true"/>

                  <input
                    ref={fullNameRef}
                    id="bs-order-fullname"
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder={text.fullNamePlaceholder}
                    autoComplete="name"
                    minLength={3}
                    maxLength={180}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'bs-order-name-error' : undefined}
                    disabled={submitting}
                    required
                  />
                </div>

                {errors.fullName && (
                  <span id="bs-order-name-error" className="bs-order-field-error" role="alert">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="bs-order-field">
                <label htmlFor="bs-order-email">{text.email}</label>

                <div className={`bs-order-input-wrap${errors.email ? ' has-error' : ''}`}>
                  <Mail size={19} strokeWidth={1.5} aria-hidden="true"/>

                  <input
                    id="bs-order-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={text.emailPlaceholder}
                    autoComplete="email"
                    maxLength={256}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'bs-order-email-error' : undefined}
                    disabled={submitting}
                  />
                </div>

                {errors.email && (
                  <span id="bs-order-email-error" className="bs-order-field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="bs-order-field">
                <label htmlFor="bs-order-phone">
                  {text.whatsApp}
                  <span>*</span>
                </label>

                <div className={`bs-order-input-wrap${errors.whatsAppNumber ? ' has-error' : ''}`}>
                  <Phone size={19} strokeWidth={1.5} aria-hidden="true"/>

                  <input
                    id="bs-order-phone"
                    type="tel"
                    name="whatsAppNumber"
                    value={form.whatsAppNumber}
                    onChange={handleChange}
                    placeholder={text.whatsAppPlaceholder}
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={25}
                    aria-invalid={Boolean(errors.whatsAppNumber)}
                    aria-describedby={errors.whatsAppNumber ? 'bs-order-phone-error' : undefined}
                    disabled={submitting}
                    required
                  />
                </div>

                {errors.whatsAppNumber && (
                  <span id="bs-order-phone-error" className="bs-order-field-error" role="alert">
                    {errors.whatsAppNumber}
                  </span>
                )}
              </div>

              <div className="bs-order-field">
                <label htmlFor="bs-order-address">
                  {text.address}
                  <span>*</span>
                </label>

                <div className={`bs-order-textarea-wrap${errors.address ? ' has-error' : ''}`}>
                  <MapPin size={19} strokeWidth={1.5} aria-hidden="true"/>

                  <textarea
                    id="bs-order-address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder={text.addressPlaceholder}
                    autoComplete="street-address"
                    minLength={5}
                    maxLength={300}
                    rows={3}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'bs-order-address-error' : undefined}
                    disabled={submitting}
                    required
                  />
                </div>

                {errors.address && (
                  <span id="bs-order-address-error" className="bs-order-field-error" role="alert">
                    {errors.address}
                  </span>
                )}
              </div>

              <p className="bs-order-note">{text.note}</p>

              {serverError && (
                <div className="bs-order-server-error" role="alert">
                  <AlertCircle size={19} strokeWidth={1.7}/>
                  <span>{serverError}</span>
                </div>
              )}

              <div className="bs-order-actions">
                <button type="button" className="bs-order-cancel" onClick={closeModal} disabled={submitting}>
                  {text.cancel}
                </button>

                <button type="submit" className="bs-order-submit" disabled={submitting}>
                  {submitting ? (
                    <>
                      <LoaderCircle size={19} className="bs-order-spinner"/>
                      <span>{text.sending}</span>
                    </>
                  ) : (
                    <>
                      <span>{text.send}</span>
                      <Send size={18} strokeWidth={1.6}/>
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}