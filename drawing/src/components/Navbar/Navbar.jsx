import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';

import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate } from 'react-router';

import {
  Bird,
  Search,
  X,
  ChevronDown,
  Check
} from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext.jsx';

import './Navbar.css';
import '../Footer/Footer.css';

const translations = {
  az: {
    home: 'Əsas səhifə',
    artworks: 'Bütün əsərlər',
    about: 'Haqqımda',
    contact: 'Əlaqə',
    searchTitle: 'Əsər axtar',
    searchPlaceholder: 'Əsərin adını daxil edin...',
    searchButton: 'Axtar',
    searchOpen: 'Axtarışı aç',
    searchClose: 'Axtarışı bağla',
    language: 'Dil seçimi',
    navigation: 'Əsas menyu'
  },

  en: {
    home: 'Home',
    artworks: 'All artworks',
    about: 'About me',
    contact: 'Contact',
    searchTitle: 'Search artworks',
    searchPlaceholder: 'Enter artwork name...',
    searchButton: 'Search',
    searchOpen: 'Open search',
    searchClose: 'Close search',
    language: 'Select language',
    navigation: 'Main navigation'
  }
};

const languages = [
  {
    code: 'az',
    label: 'Azərbaycan'
  },
  {
    code: 'en',
    label: 'English'
  }
];

function LanguageDropdown({ lang, setLang, label }) {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);

  const activeLanguage =
    languages.find(
      (language) => language.code === lang
    ) || languages[0];

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event) {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);

        triggerRef.current?.focus({
          preventScroll: true
        });
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    document.addEventListener(
      'keydown',
      handleEscape
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );

      document.removeEventListener(
        'keydown',
        handleEscape
      );
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const activeIndex = languages.findIndex(
      (language) => language.code === lang
    );

    optionRefs.current[Math.max(0, activeIndex)]?.focus({
      preventScroll: true
    });
  }, [isOpen, lang]);

  function handleLanguageChange(code) {
    setLang(code);
    setIsOpen(false);

    triggerRef.current?.focus({
      preventScroll: true
    });
  }

  function handleTriggerKeyDown(event) {
    if (
      event.key === 'ArrowDown' ||
      event.key === 'ArrowUp'
    ) {
      event.preventDefault();
      setIsOpen(true);
    }
  }

  function handleMenuKeyDown(event) {
    const currentIndex = optionRefs.current.indexOf(
      document.activeElement
    );

    if (event.key === 'ArrowDown') {
      event.preventDefault();

      const nextIndex =
        (currentIndex + 1) % languages.length;

      optionRefs.current[nextIndex]?.focus({
        preventScroll: true
      });
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();

      const nextIndex =
        (currentIndex - 1 + languages.length) %
        languages.length;

      optionRefs.current[nextIndex]?.focus({
        preventScroll: true
      });
    }

    if (event.key === 'Home') {
      event.preventDefault();

      optionRefs.current[0]?.focus({
        preventScroll: true
      });
    }

    if (event.key === 'End') {
      event.preventDefault();

      optionRefs.current[languages.length - 1]?.focus({
        preventScroll: true
      });
    }
  }

  return (
    <div
      ref={dropdownRef}
      className={`drawing-language${isOpen ? ' is-open' : ''}`}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="drawing-language-trigger"
        aria-label={`${label}: ${activeLanguage.label}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={
          isOpen ? 'drawing-language-menu' : undefined
        }
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="drawing-language-current">
          {activeLanguage.label}
        </span>

        <ChevronDown
          className="drawing-language-chevron"
          size={15}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id="drawing-language-menu"
          className="drawing-language-menu"
          role="menu"
          aria-label={label}
          onKeyDown={handleMenuKeyDown}
        >
          {languages.map((language, index) => {
            const isActive = lang === language.code;

            return (
              <button
                key={language.code}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                tabIndex={-1}
                className={`drawing-language-option${isActive ? ' active' : ''}`}
                onClick={() =>
                  handleLanguageChange(language.code)
                }
              >
                <span className="drawing-language-option-label">
                  {language.label}
                </span>

                {isActive && (
                  <Check
                    className="drawing-language-check"
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { lang, setLang } = useLanguage();

  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const searchInputRef = useRef(null);
  const searchButtonRef = useRef(null);
  const modalRef = useRef(null);

  const text = translations[lang] || translations.az;

  useEffect(() => {
    if (
      !languages.some(
        (language) => language.code === lang
      )
    ) {
      setLang('az');
    }
  }, [lang, setLang]);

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

  function closeSearch() {
    setSearchOpen(false);
  }

  useLayoutEffect(() => {
    if (!searchOpen) return;

    const body = document.body;
    const root = document.documentElement;

    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const previousFocus = document.activeElement;
    const previousBoxSizing = body.style.boxSizing;

    const previousBodyWidth =
      body.getBoundingClientRect().width;

    const currentPaddingRight =
      parseFloat(
        window.getComputedStyle(body).paddingRight
      ) || 0;

    body.style.overflow = 'hidden';

    const currentBodyWidth =
      body.getBoundingClientRect().width;

    const scrollbarCompensation = Math.max(
      0,
      currentBodyWidth - previousBodyWidth
    );

    if (scrollbarCompensation > 0) {
      body.style.boxSizing = 'border-box';

      body.style.paddingRight =
        `${currentPaddingRight + scrollbarCompensation}px`;
    }

    searchInputRef.current?.focus({
      preventScroll: true
    });

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        return;
      }

      if (event.key === 'Tab') {
        const elements =
          modalRef.current?.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]'
          );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();

          last.focus({
            preventScroll: true
          });
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();

          first.focus({
            preventScroll: true
          });
        }
      }
    }

    document.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      body.style.boxSizing = previousBoxSizing;

      document.removeEventListener(
        'keydown',
        handleKeyDown
      );

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected &&
        previousFocus !== body &&
        previousFocus !== root
      ) {
        previousFocus.focus({
          preventScroll: true
        });
      } else {
        searchButtonRef.current?.focus({
          preventScroll: true
        });
      }
    };
  }, [searchOpen]);

  function handleSearch(event) {
    event.preventDefault();

    const value = searchTerm.trim();

    if (!value) {
      searchInputRef.current?.focus({
        preventScroll: true
      });

      return;
    }

    navigate(
      `/artworks?search=${encodeURIComponent(value)}`
    );

    setSearchOpen(false);
    setSearchTerm('');
  }

  return (
    <>
      <header className="drawing-header">
        <div className="drawing-container drawing-mainbar">

          <div className="drawing-header-tools">

            <LanguageDropdown
              lang={lang}
              setLang={setLang}
              label={text.language}
            />

            <button
              ref={searchButtonRef}
              type="button"
              className="drawing-search-toggle"
              aria-label={text.searchOpen}
              title={text.searchOpen}
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(true)}
            >
              <Search
                size={24}
                strokeWidth={1.6}
              />
            </button>

          </div>

          <Link
            className="drawing-logo"
            to="/"
            aria-label="Blue Sparrow"
          >
            <span className="bs-brand-bird bs-header-brand-icon">
              <Bird
                size={26}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>

            <span className="drawing-logo-text">
              blue sparrow
            </span>

            <span className="drawing-artist-name">
              Afsana Shamdinli
            </span>
          </Link>

        </div>

        <nav
          className="drawing-navrow"
          aria-label={text.navigation}
        >
          <div className="drawing-container navrow-inner">

            {menuLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `drawing-nav-link${isActive ? ' active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}

          </div>
        </nav>
      </header>

      {searchOpen &&
        createPortal(
          <div
            className="drawing-search-overlay"
            onClick={closeSearch}
          >
            <section
              ref={modalRef}
              className="drawing-search-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawing-search-title"
              onClick={(event) =>
                event.stopPropagation()
              }
            >
              <div className="drawing-search-modal-header">

                <h2 id="drawing-search-title">
                  {text.searchTitle}
                </h2>

                <button
                  type="button"
                  className="drawing-search-close"
                  onClick={closeSearch}
                  aria-label={text.searchClose}
                >
                  <X
                    size={24}
                    strokeWidth={1.6}
                  />
                </button>

              </div>

              <form
                className="drawing-modal-search-form"
                role="search"
                onSubmit={handleSearch}
              >
                <Search
                  size={21}
                  strokeWidth={1.6}
                />

                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                  placeholder={text.searchPlaceholder}
                  aria-label={text.searchTitle}
                  autoComplete="off"
                />

                <button type="submit">
                  {text.searchButton}
                </button>

              </form>

            </section>
          </div>,
          document.body
        )}
    </>
  );
}

export { Header };