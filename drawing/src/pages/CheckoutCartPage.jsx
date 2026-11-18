import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, Trash2, X } from 'lucide-react';
import { useCollection } from '../context/CollectionContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { api, imageUrl } from '../services/api.js';
import { artworkPath, firstPhoto, formatPrice, errText } from '../services/helpers.js';
import { Empty, SimpleInfoPage } from '../components/Shared.jsx';
import './CheckoutCartPage.css';

const emptyCustomer = {
  firstName: '',
  lastName: '',
  birthDate: '',
  email: '',
  phoneNumber: '',
  country: '',
  city: '',
  district: '',
  streetAddress: '',
  buildingNumber: '',
  postalCode: ''
};

const translations = {
  az: {
    order: 'Sifariş et',
    form: 'Sifariş məlumatları',
    firstName: 'Ad',
    lastName: 'Soyad',
    birthDate: 'Doğum tarixi',
    email: 'E-poçt',
    phoneNumber: 'Telefon nömrəsi',
    country: 'Ölkə',
    city: 'Şəhər',
    district: 'Rayon / qəsəbə',
    streetAddress: 'Küçə və tam ünvan',
    buildingNumber: 'Bina / ev nömrəsi',
    postalCode: 'Poçt indeksi',
    submit: 'Sifarişi göndər',
    successTitle: 'Sifarişiniz qəbul edildi!',
    successText: 'Müraciətiniz uğurla qeydə alındı. Tezliklə sizinlə əlaqə saxlanılacaq.',
    note: 'Bu mərhələdə ödəniş tutulmur. Sifariş administrator tərəfindən yoxlanılacaq.',
    sold: 'Satılıb',
    unavailable: 'Səbətdə əlçatan olmayan əsər var. Səbəti yoxlayın.',
    close: 'Bağla',
    clear: 'Səbəti təmizlə'
  },

  en: {
    order: 'Place order',
    form: 'Order details',
    firstName: 'First name',
    lastName: 'Last name',
    birthDate: 'Date of birth',
    email: 'Email',
    phoneNumber: 'Phone',
    country: 'Country',
    city: 'City',
    district: 'District',
    streetAddress: 'Street and full address',
    buildingNumber: 'Building / house number',
    postalCode: 'Postal code',
    submit: 'Submit order',
    successTitle: 'Your order was received!',
    successText: 'Your request has been recorded. We will contact you shortly.',
    note: 'No payment is taken at this stage. An administrator will review your request.',
    sold: 'Sold',
    unavailable: 'One or more artworks are unavailable. Please review your cart.',
    close: 'Close',
    clear: 'Clear cart'
  }
};

export default function CheckoutCartPage() {
  const { lang, t } = useLanguage();
  const { cart, removeCart, clearCart } = useCollection();

  const words = translations[lang] || translations.az;

  const [open, setOpen] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [customer, setCustomer] = useState(emptyCustomer);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const total = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const hasSold = cart.some(item => String(item.status || '').toLowerCase() === 'sold');

  const today = new Date();

  const maxBirthDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');

  const fields = [
    ['firstName', 'text', 'given-name'],
    ['lastName', 'text', 'family-name'],
    ['birthDate', 'date', 'bday'],
    ['email', 'email', 'email'],
    ['phoneNumber', 'tel', 'tel'],
    ['country', 'text', 'country-name'],
    ['city', 'text', 'address-level2'],
    ['district', 'text', 'address-level3'],
    ['streetAddress', 'text', 'street-address'],
    ['buildingNumber', 'text', 'off'],
    ['postalCode', 'text', 'postal-code']
  ];

  function change(event) {
    const { name, value } = event.target;

    setCustomer(old => ({ ...old, [name]: value }));
    setError('');
  }

  async function sendOrder(event) {
    event.preventDefault();

    if (busy || !cart.length || hasSold) return;

    setBusy(true);
    setError('');

    try {
      const body = Object.fromEntries(
        Object.entries(customer).map(([key, value]) => [key, value.trim()])
      );

      const result = await api.placeOrder({
        ...body,
        artworkIds: cart.map(item => item.id)
      });

      if (result?.status !== 'Pending')
        throw new Error(t('responseError'));

      clearCart();
      setOpen(false);
      setCompleted(true);
      setCustomer(emptyCustomer);
    } catch (requestError) {
      setError(requestError.status === 409 ? words.unavailable : errText(requestError, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <SimpleInfoPage title={t('cart')}>
      {!cart.length ? (
        <Empty title={t('noCart')}/>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <article className="cart-row" key={item.id}>
                <Link to={artworkPath(item)}>
                  <img src={imageUrl(firstPhoto(item))} alt={item.title}/>
                </Link>

                <div>
                  <Link to={artworkPath(item)}>
                    <h3>{item.title}</h3>
                  </Link>

                  <strong>{formatPrice(item.price, lang)}</strong>

                  {String(item.status || '').toLowerCase() === 'sold' && (
                    <span className="cart-sold">{words.sold}</span>
                  )}
                </div>

                <button type="button" className="btn-text"
                  onClick={() => removeCart(item.id)} aria-label={t('remove')}>
                  <Trash2 size={20}/>
                </button>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>{t('subtotal')}</h2>
            <strong>{formatPrice(total, lang)}</strong>
            <p>{words.note}</p>

            {hasSold && (
              <div className="error-box">{words.unavailable}</div>
            )}

            <button className="btn btn-terra btn-wide" type="button"
              disabled={hasSold} onClick={() => setOpen(true)}>
              {words.order}
              <ArrowRight size={18}/>
            </button>

            <button className="btn btn-outline btn-wide" type="button" onClick={clearCart}>
              {words.clear}
            </button>
          </aside>
        </div>
      )}

      {open && (
        <div className="checkout-modal-backdrop">
          <div className="checkout-modal" role="dialog" aria-modal="true"
            aria-labelledby="checkout-title">

            <div className="checkout-modal-header">
              <h2 id="checkout-title">{words.form}</h2>

              <button type="button" disabled={busy}
                aria-label={words.close} onClick={() => setOpen(false)}>
                <X size={22}/>
              </button>
            </div>

            <form onSubmit={sendOrder}>
              <div className="checkout-fields">
                {fields.map(([name, type, autoComplete]) => (
                  <label key={name}>
                    {words[name]} <span>*</span>

                    <input name={name} type={type} value={customer[name]}
                      onChange={change} autoComplete={autoComplete}
                      min={name === 'birthDate' ? '1900-01-01' : undefined}
                      max={name === 'birthDate' ? maxBirthDate : undefined}
                      minLength={
                        name === 'streetAddress' ? 5 :
                        name === 'postalCode' ? 3 :
                        name === 'buildingNumber' ? 1 :
                        type === 'text' ? 2 : undefined
                      }
                      pattern={name === 'phoneNumber' ? '\\+?[0-9 ()\\-]{9,22}' : undefined}
                      maxLength={300} required/>
                  </label>
                ))}
              </div>

              <p className="checkout-privacy-note">{words.note}</p>

              {error && (
                <div className="error-box" role="alert">{error}</div>
              )}

              <button className="btn btn-terra btn-wide" type="submit" disabled={busy}>
                {busy ? t('loading') : words.submit}
                <ArrowRight size={18}/>
              </button>
            </form>
          </div>
        </div>
      )}

      {completed && (
        <div className="checkout-modal-backdrop">
          <div className="checkout-success" role="dialog" aria-modal="true"
            aria-labelledby="order-success-title">

            <CheckCircle2 size={64}/>
            <h2 id="order-success-title">{words.successTitle}</h2>
            <p>{words.successText}</p>

            <button className="btn btn-terra btn-wide"
              type="button" onClick={() => setCompleted(false)}>
              {words.close}
            </button>
          </div>
        </div>
      )}
    </SimpleInfoPage>
  );
}