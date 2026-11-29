import { Link, Navigate, useNavigate, useLocation } from 'react-router';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { Spinner, ApiFailure, SimpleInfoPage } from '../components/Shared.jsx';

const translations = {
  az: {
    account: 'Şəxsi kabinet',
    description: 'Şəxsi hesab məlumatlarınız.',
    artworks: 'Bütün əsərlərə bax'
  },
  en: {
    account: 'My account',
    description: 'Your personal account information.',
    artworks: 'View all artworks'
  }
};

export function ArtistRoute({ children }) {
  const { token, profile, checking, authError, retryProfile } = useAuth();
  const { t } = useLanguage();

  if (!token)
    return <Navigate to="/login" replace/>;

  if (authError)
    return <ApiFailure error={authError} retry={retryProfile}/>;

  if (checking || !profile)
    return <Spinner/>;

  if (profile.artistStatus !== 'Approved' || !profile.emailConfirmed) {
    return (
      <SimpleInfoPage title={t('awaiting')} description={t('notApproved')}>
        <Link className="btn btn-outline" to="/">{t('home')}</Link>
      </SimpleInfoPage>
    );
  }

  return children;
}

export function AccountPage() {
  const { profile, logout } = useAuth();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const text = translations[lang] || translations.az;

  async function handleLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <SimpleInfoPage title={text.account} description={text.description}>
      {location.state?.notice && (
        <div className="success-box" role="status">
          {location.state.notice}
        </div>
      )}

      <div className="artist-account-top">
        <div className="account-identity">
          <span className="account-avatar">
            {profile?.firstName?.[0]}{profile?.lastName?.[0]}
          </span>

          <div>
            <h2>{profile?.firstName} {profile?.lastName}</h2>
            <p>{profile?.email}</p>

            <span className="state-pill state-approved">
              <CheckCircle2 size={15}/>
              {t('approved')}
            </span>
          </div>
        </div>

        <div className="account-quick-actions">
          <Link className="btn btn-terra" to="/artworks">
            {text.artworks}
            <ArrowRight size={17}/>
          </Link>

          <button className="btn btn-outline" type="button" onClick={handleLogout}>
            {t('logout')}
          </button>
        </div>
      </div>
    </SimpleInfoPage>
  );
}