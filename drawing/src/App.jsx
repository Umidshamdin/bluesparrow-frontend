import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Header, Footer } from './components/Layout.jsx';
import {
  HomePage, ArtworkListPage, ArtworkDetailPage, FavoritesPage
} from './pages/MarketplacePages.jsx';
import {
  RegistrationPage, LoginPage, PasswordResetPage
} from './pages/AuthPages.jsx';
import CheckoutCartPage from './pages/CheckoutCartPage.jsx';
import { ArtistRoute, AccountPage } from './pages/ArtistPages.jsx';
import {
  AboutPage, HowPage, FaqPage, ContactPage,
  TermsPage, PrivacyPage, CommunityPage, NotFoundPage
} from './pages/InfoPages.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop/>
      <Header/>

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage/>}/>

          <Route path="/artworks" element={<ArtworkListPage/>}/>
          <Route path="/artworks/:id" element={<ArtworkDetailPage/>}/>

          <Route path="/register" element={<RegistrationPage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/forgot-password" element={<PasswordResetPage/>}/>

          <Route path="/account" element={
            <ArtistRoute>
              <AccountPage/>
            </ArtistRoute>
          }/>

          <Route path="/favorites" element={<FavoritesPage/>}/>
          <Route path="/cart" element={<CheckoutCartPage/>}/>
          <Route path="/checkout" element={<CheckoutCartPage/>}/>

          <Route path="/about" element={<AboutPage/>}/>
          <Route path="/how-it-works" element={<HowPage/>}/>
          <Route path="/faq" element={<FaqPage/>}/>
          <Route path="/contact" element={<ContactPage/>}/>
          <Route path="/terms" element={<TermsPage/>}/>
          <Route path="/privacy" element={<PrivacyPage/>}/>
          <Route path="/community" element={<CommunityPage/>}/>

          <Route path="*" element={<NotFoundPage/>}/>
        </Routes>
      </main>

      <Footer/>
    </>
  );
}