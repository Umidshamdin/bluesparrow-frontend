import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import { errText } from '../services/helpers.js';
import './AuthPages.css';

const initialForm = {
  firstName: '',
  lastName: '',
  birthDate: '',
  email: '',
  phoneNumber: '',
  password: '',
  confirmPassword: ''
};

const strongPassword = (value) =>
  value.length >= 12 &&
  /[A-Z]/.test(value) &&
  /[a-z]/.test(value) &&
  /\d/.test(value) &&
  /[^A-Za-z0-9]/.test(value);

function PasswordField({
  value,
  onChange,
  label,
  autoComplete = 'new-password'
}) {
  const [visible, setVisible] = useState(false);

  return (
    <label>
      {label}

      <span className="auth-password-field">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          required
          minLength={autoComplete === 'current-password' ? 1 : 12}
          maxLength={128}
          autoComplete={autoComplete}
        />

        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? 'Şifrəni gizlət' : 'Şifrəni göstər'}
        >
          {visible
            ? <EyeOff size={19} />
            : <Eye size={19} />}
        </button>
      </span>
    </label>
  );
}

export function RegistrationPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);

  const [email, setEmail] = useState(
    () => sessionStorage.getItem('bluesparrow_pending_email') || ''
  );

  const [stage, setStage] = useState(
    () => sessionStorage.getItem('bluesparrow_pending_email')
      ? 'verify'
      : 'register'
  );

  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const today = new Date();

  const maxDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setTimeout(
      () => setSeconds(
        (current) => Math.max(0, current - 1)
      ),
      1000
    );

    return () => clearTimeout(timer);
  }, [seconds]);

  function update(event) {
    const { name, value } = event.target;

    setForm((old) => ({
      ...old,
      [name]: value
    }));

    setError('');
  }

  async function register(event) {
    event.preventDefault();

    if (
      !form.birthDate ||
      form.birthDate > maxDate ||
      form.birthDate < '1900-01-01'
    ) {
      setError(t('formError'));
      return;
    }

    if (!strongPassword(form.password)) {
      setError(t('passwordRequirement'));
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError(t('passwordMismatch'));
      return;
    }

    setLoading(true);
    setError('');

    try {
      const body = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        birthDate: form.birthDate,
        email: form.email.trim().toLowerCase(),
        phoneNumber: form.phoneNumber.trim(),
        password: form.password
      };

      const result = await api.register(body);

      const address = result?.email || body.email;

      sessionStorage.setItem(
        'bluesparrow_pending_email',
        address
      );

      setEmail(address);
      setCode('');
      setSeconds(60);
      setStage('verify');
    } catch (requestError) {
      setError(errText(requestError, t));
    } finally {
      setLoading(false);
    }
  }

  async function verify(event) {
    event.preventDefault();

    if (!/^\d{6}$/.test(code)) return;

    setLoading(true);
    setError('');

    try {
      const result = await api.verifyRegistration({
        email,
        code
      });

      if (result?.status !== 'Pending') {
        throw new Error(t('responseError'));
      }

      sessionStorage.removeItem(
        'bluesparrow_pending_email'
      );

      setPending(true);
    } catch (requestError) {
      setError(errText(requestError, t));
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (loading || seconds > 0) return;

    setLoading(true);
    setError('');

    try {
      await api.resendRegistration({ email });

      setCode('');
      setSeconds(60);
    } catch (requestError) {
      setError(errText(requestError, t));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="minimal-auth">
      {stage === 'register' ? (
        <form
          className="minimal-auth-card minimal-auth-register"
          onSubmit={register}
        >
          <h1>{t('registerButton')}</h1>

          <div className="auth-field-grid">
            <label>
              {t('name')}

              <input
                name="firstName"
                value={form.firstName}
                onChange={update}
                autoComplete="given-name"
                minLength={2}
                maxLength={90}
                required
              />
            </label>

            <label>
              {t('surname')}

              <input
                name="lastName"
                value={form.lastName}
                onChange={update}
                autoComplete="family-name"
                minLength={2}
                maxLength={90}
                required
              />
            </label>
          </div>

          <label>
            {t('birthday')}

            <input
              type="date"
              name="birthDate"
              value={form.birthDate}
              onChange={update}
              min="1900-01-01"
              max={maxDate}
              required
            />
          </label>

          <label>
            {t('email')}

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              autoComplete="email"
              required
            />
          </label>

          <label>
            {t('phone')}

            <input
              type="tel"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={update}
              placeholder="+994501234567"
              pattern="\+?[0-9 ()-]{9,22}"
              autoComplete="tel"
              required
            />
          </label>

          <PasswordField
            label={t('password')}
            value={form.password}
            onChange={(e) => setForm((old) => ({
              ...old,
              password: e.target.value
            }))}
          />

          <PasswordField
            label={t('confirmPassword')}
            value={form.confirmPassword}
            onChange={(e) => setForm((old) => ({
              ...old,
              confirmPassword: e.target.value
            }))}
          />

          <small className="auth-hint">
            {t('passwordRequirement')}
          </small>

          {error && (
            <div className="error-box" role="alert">
              {error}
            </div>
          )}

          <button
            className="btn btn-terra btn-wide"
            type="submit"
            disabled={loading}
          >
            {loading
              ? t('loading')
              : t('registerButton')}

            <ArrowRight size={17} />
          </button>

          <Link
            className="auth-form-link"
            to="/login"
          >
            {t('login')}
          </Link>
        </form>
      ) : (
        <form
          className="minimal-auth-card"
          onSubmit={verify}
        >
          <span className="auth-form-icon">
            <Mail size={28} />
          </span>

          <h1>{t('confirmEmail')}</h1>

          <p className="auth-hint">
            {email}
          </p>

          <label>
            {t('code')}

            <input
              className="auth-otp"
              value={code}
              onChange={(e) => setCode(
                e.target.value
                  .replace(/\D/g, '')
                  .slice(0, 6)
              )}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              pattern="[0-9]{6}"
              placeholder="000000"
              required
            />
          </label>

          {error && (
            <div className="error-box" role="alert">
              {error}
            </div>
          )}

          <button
            className="btn btn-terra btn-wide"
            type="submit"
            disabled={loading || code.length !== 6}
          >
            {loading
              ? t('loading')
              : t('confirmEmail')}
          </button>

          <button
            type="button"
            className="auth-link-button"
            onClick={resend}
            disabled={loading || seconds > 0}
          >
            {seconds > 0
              ? `${t('resend')} (${seconds}s)`
              : t('resend')}
          </button>
        </form>
      )}

      {pending && (
        <div className="modal-screen">
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pending-title"
          >
            <div className="icon-circle">
              <CheckCircle2 size={35} />
            </div>

            <h2 id="pending-title">
              {t('awaiting')}
            </h2>

            <p>
              {t('awaitingBody')}
            </p>

            <button
              type="button"
              className="btn btn-terra btn-wide"
              onClick={() => navigate('/')}
            >
              {t('home')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export function LoginPage() {
  const { t } = useLanguage();
  const { session, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (session) {
    return <Navigate to="/account" replace />;
  }

  async function submit(event) {
    event.preventDefault();

    setLoading(true);
    setError('');

    try {
      const result = await api.artistLogin(
        email.trim().toLowerCase(),
        password
      );

      login(result);

      navigate('/account', {
        replace: true
      });
    } catch (requestError) {
      setError(errText(requestError, t));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="minimal-auth">
      <form
        className="minimal-auth-card"
        onSubmit={submit}
      >
        <h1>{t('login')}</h1>

        <label>
          {t('email')}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>

        <PasswordField
          label={t('password')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />

        {error && (
          <div className="error-box" role="alert">
            {error}
          </div>
        )}

        <button
          className="btn btn-terra btn-wide"
          type="submit"
          disabled={loading}
        >
          {loading
            ? t('loading')
            : t('login')}

          <ArrowRight size={17} />
        </button>

        <Link
          className="auth-form-link"
          to="/forgot-password"
        >
          {t('forgotPassword')}
        </Link>

        <Link
          className="auth-form-link"
          to="/register"
        >
          {t('registerButton')}
        </Link>
      </form>
    </section>
  );
}

export function PasswordResetPage() {
  const { t } = useLanguage();

  const [stage, setStage] = useState('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();

    setLoading(true);
    setError('');

    try {
      if (stage === 'email') {
        await api.requestPasswordReset(
          email.trim().toLowerCase()
        );

        setStage('reset');
      } else {
        if (!strongPassword(password)) {
          throw new Error(t('passwordRequirement'));
        }

        if (password !== confirmPassword) {
          throw new Error(t('passwordMismatch'));
        }

        await api.resetPassword(
          email.trim().toLowerCase(),
          code,
          password
        );

        setStage('completed');
      }
    } catch (requestError) {
      setError(errText(requestError, t));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="minimal-auth">
      <form
        className="minimal-auth-card"
        onSubmit={submit}
      >
        <span className="auth-form-icon">
          <LockKeyhole size={27} />
        </span>

        <h1>{t('resetPassword')}</h1>

        {stage === 'completed' ? (
          <Link
            className="btn btn-terra btn-wide"
            to="/login"
          >
            {t('login')}
          </Link>
        ) : (
          <>
            <label>
              {t('email')}

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly={stage === 'reset'}
                required
              />
            </label>

            {stage === 'reset' && (
              <>
                <label>
                  {t('code')}

                  <input
                    value={code}
                    onChange={(e) => setCode(
                      e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 6)
                    )}
                    inputMode="numeric"
                    maxLength={6}
                    pattern="[0-9]{6}"
                    required
                  />
                </label>

                <PasswordField
                  label={t('newPassword')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <PasswordField
                  label={t('confirmPassword')}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </>
            )}

            {error && (
              <div className="error-box" role="alert">
                {error}
              </div>
            )}

            <button
              className="btn btn-terra btn-wide"
              type="submit"
              disabled={loading}
            >
              {loading
                ? t('loading')
                : stage === 'email'
                  ? t('sendCode')
                  : t('resetPassword')}
            </button>
          </>
        )}

        <Link
          className="auth-form-link"
          to="/login"
        >
          {t('backToLogin')}
        </Link>
      </form>
    </section>
  );
}
