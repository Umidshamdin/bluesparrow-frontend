import { Link, NavLink } from 'react-router';
import { Bird, ArrowUp } from 'lucide-react';

import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaYoutube,
  FaPinterestP,
  FaLinkedinIn
} from 'react-icons/fa';

import { useLanguage } from '../../context/LanguageContext.jsx';

import './Footer.css';

const translations = {
  az: {
    home: 'Əsas səhifə',
    artworks: 'Bütün əsərlər',
    about: 'Haqqımda',
    contact: 'Əlaqə',
    description: 'Rənglərin və sənətin ilhamverici dünyası.',
    copyright: 'Bütün hüquqlar qorunur.',
    backToTop: 'Yuxarı qayıt',
    navigation: 'Aşağı menyu',
    socials: 'Sosial şəbəkələr'
  },

  en: {
    home: 'Home',
    artworks: 'All artworks',
    about: 'About me',
    contact: 'Contact',
    description: 'The inspiring world of colors and art.',
    copyright: 'All rights reserved.',
    backToTop: 'Back to top',
    navigation: 'Footer navigation',
    socials: 'Social networks'
  }
};

const socialLinks = [
  {
    name: 'Instagram',
    Icon: FaInstagram
  },
  {
    name: 'Facebook',
    Icon: FaFacebookF
  },
  {
    name: 'TikTok',
    Icon: FaTiktok
  },
  {
    name: 'YouTube',
    Icon: FaYoutube
  },
  {
    name: 'Pinterest',
    Icon: FaPinterestP
  },
  {
    name: 'LinkedIn',
    Icon: FaLinkedinIn
  }
];

export default function Footer() {
  const { lang } = useLanguage();

  const text = translations[lang] || translations.az;

  const currentYear = new Date().getFullYear();

  const menuLinks = [
    {
      to: '/',
      label: text.home
    },
    {
      to: '/artworks',
      label: text.artworks
    },
    {
      to: '/about',
      label: text.about
    },
    {
      to: '/contact',
      label: text.contact
    }
  ];

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  }

  return (
    <footer className="drawing-footer">
      <div className="bs-footer-container">

        <div className="bs-footer-brand-section">

          <Link
            className="bs-footer-logo"
            to="/"
            aria-label="Blue Sparrow"
            onClick={scrollToTop}
          >
            <span className="bs-brand-bird bs-footer-brand-icon">
              <Bird
                size={26}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>

            <span className="bs-footer-logo-text">
              blue sparrow
            </span>

            <span className="bs-footer-artist-name">
              Afsana Shamdinli
            </span>
          </Link>

          <p className="bs-footer-description">
            {text.description}
          </p>

          <div
            className="bs-footer-socials"
            aria-label={text.socials}
          >
            {socialLinks.map(({ name, Icon }) => (
              <Link
                key={name}
                to="/community"
                className="bs-footer-social-link"
                aria-label={name}
                title={name}
              >
                <Icon size={17} />
              </Link>
            ))}
          </div>

        </div>

        <nav
          className="bs-footer-navigation"
          aria-label={text.navigation}
        >
          {menuLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `bs-footer-nav-link${isActive ? ' active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="bs-footer-bottom">

          <div className="bs-footer-copyright">
            <span>
              © {currentYear} Blue Sparrow.
            </span>

            <span>
              {text.copyright}
            </span>
          </div>

          <button
            type="button"
            className="bs-footer-back-top"
            onClick={scrollToTop}
            aria-label={text.backToTop}
            title={text.backToTop}
          >
            <span className="bs-footer-back-top-text">
              {text.backToTop}
            </span>

            <span className="bs-footer-back-top-icon">
              <ArrowUp
                size={18}
                strokeWidth={1.7}
              />
            </span>
          </button>

        </div>

      </div>
    </footer>
  );
}

export { Footer };