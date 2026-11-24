import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';

import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
} from 'lucide-react';

import { imageUrl } from '../../services/api.js';
import './HeroSlider.css';

const AUTO_DELAY = 3000;

const EMPTY_SLIDES = [];

const labels = {
  az: {
    slider: 'Ana səhifə slayderi',
    select: 'Slayd seçimi',
    slide: 'Slayd',
    play: 'Avtomatik keçidi başlat',
    pause: 'Avtomatik keçidi dayandır',
    previous: 'Əvvəlki slayd',
    next: 'Növbəti slayd'
  },

  en: {
    slider: 'Home page carousel',
    select: 'Choose a slide',
    slide: 'Slide',
    play: 'Start autoplay',
    pause: 'Pause autoplay',
    previous: 'Previous slide',
    next: 'Next slide'
  },

  ru: {
    slider: 'Слайдер главной страницы',
    select: 'Выбор слайда',
    slide: 'Слайд',
    play: 'Запустить автопрокрутку',
    pause: 'Приостановить автопрокрутку',
    previous: 'Предыдущий слайд',
    next: 'Следующий слайд'
  }
};

export default function HeroSlider({
  slides = EMPTY_SLIDES,
  lang = 'az'
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(149);

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const touchStart = useRef(null);
  const remainingTime = useRef(AUTO_DELAY);

  const count = slides.length;

  const index = count
    ? Math.min(activeIndex, count - 1)
    : 0;

  const slide = slides[index];

  const isPaused =
    manualPaused ||
    isHovered ||
    isFocused ||
    reducedMotion;

  const text = labels[lang] || labels.az;

  useEffect(() => {
    setActiveIndex(0);
  }, [slides]);

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const update = () => {
      setReducedMotion(media.matches);
    };

    update();

    media.addEventListener('change', update);

    return () => {
      media.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const header = document.querySelector('.drawing-header');

    if (!header) {
      setHeaderHeight(0);
      return;
    }

    const update = () => {
      setHeaderHeight(
        Math.ceil(header.getBoundingClientRect().height)
      );
    };

    const observer = new ResizeObserver(update);

    update();

    observer.observe(header);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    remainingTime.current = AUTO_DELAY;
  }, [index, slides]);

  useEffect(() => {
    if (isPaused || count < 2) return;

    const started = performance.now();

    const timer = window.setTimeout(() => {
      setActiveIndex(
        (previous) => (previous + 1) % count
      );
    }, remainingTime.current);

    return () => {
      window.clearTimeout(timer);

      remainingTime.current = Math.max(
        0,
        remainingTime.current -
          (performance.now() - started)
      );
    };
  }, [index, isPaused, count, slides]);

  useLayoutEffect(() => {
    const container = contentRef.current;
    const heading = titleRef.current;

    if (!container || !heading) return;

    const fit = () => {
      heading.style.removeProperty('font-size');

      const available = container.clientWidth;

      const width =
        heading.getBoundingClientRect().width;

      const size = parseFloat(
        window.getComputedStyle(heading).fontSize
      );

      if (
        available > 0 &&
        width > available &&
        size > 0
      ) {
        heading.style.fontSize =
          `${size * available / width * 0.985}px`;
      }
    };

    fit();

    const observer = new ResizeObserver(fit);

    observer.observe(container);

    window.addEventListener('resize', fit);

    let disposed = false;

    document.fonts?.ready.then(() => {
      if (!disposed) {
        fit();
      }
    });

    return () => {
      disposed = true;

      observer.disconnect();

      window.removeEventListener('resize', fit);
    };
  }, [slide?.id, slide?.title, slide?.accent]);

  function goToSlide(value) {
    if (count > 0) {
      setActiveIndex((value + count) % count);
    }
  }

  function nextSlide() {
    if (count > 1) {
      setActiveIndex(
        (previous) => (previous + 1) % count
      );
    }
  }

  function previousSlide() {
    if (count > 1) {
      setActiveIndex(
        (previous) =>
          (previous - 1 + count) % count
      );
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nextSlide();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previousSlide();
    }
  }

  function handleTouchStart(event) {
    const point = event.changedTouches[0];

    touchStart.current = point
      ? {
          x: point.clientX,
          y: point.clientY
        }
      : null;
  }

  function handleTouchEnd(event) {
    const start = touchStart.current;
    const point = event.changedTouches[0];

    touchStart.current = null;

    if (!start || !point) return;

    const dx = start.x - point.clientX;
    const dy = start.y - point.clientY;

    if (
      Math.abs(dx) < 50 ||
      Math.abs(dx) <= Math.abs(dy)
    ) {
      return;
    }

    if (dx > 0) {
      nextSlide();
    } else {
      previousSlide();
    }
  }

  if (!slide) return null;

  return (
    <section
      className={
        `hero-carousel` +
        `${isPaused ? ' is-paused' : ''}` +
        `${count < 2 ? ' is-single' : ''}`
      }
      style={{
        '--bs-hero-header-height': `${headerHeight}px`,
        '--bs-hero-delay': `${AUTO_DELAY}ms`
      }}
      aria-label={text.slider}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) {
          setIsFocused(true);
        }
      }}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setIsFocused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <div
        className="bs-hero-slides"
        aria-hidden="true"
      >
        {slides.map((item, itemIndex) => (
          <div
            key={item.id}
            className={
              `bs-hero-slide` +
              `${itemIndex === index ? ' active' : ''}`
            }
          >
            <img
              src={imageUrl(item.imageUrl)}
              alt=""
              className="bs-hero-image"
              loading="eager"
              decoding="async"
              fetchPriority={
                itemIndex === 0 ? 'high' : 'auto'
              }
            />

            <div className="bs-hero-overlay" />
          </div>
        ))}
      </div>

      <div className="bs-hero-container">
        <div
          className="bs-hero-content"
          ref={contentRef}
        >
          <h1
            key={slide.id}
            ref={titleRef}
            className="bs-hero-title"
          >
            {slide.title}

            {slide.accent && (
              <>
                {' '}
                <em>{slide.accent}</em>
              </>
            )}
          </h1>
        </div>
      </div>

      <div className="bs-hero-bottom">
        <div className="bs-hero-bottom-inner">

          <span className="bs-hero-current">
            {String(index + 1).padStart(2, '0')}
            {' / '}
            {String(count).padStart(2, '0')}
          </span>

          <div
            className="bs-hero-pagination"
            aria-label={text.select}
          >
            {slides.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                className={
                  `bs-hero-dot` +
                  `${itemIndex === index ? ' active' : ''}`
                }
                aria-label={
                  `${text.slide} ${itemIndex + 1}`
                }
                aria-current={
                  itemIndex === index
                    ? 'true'
                    : undefined
                }
                onClick={() => goToSlide(itemIndex)}
              >
                <span />
              </button>
            ))}
          </div>

          <div className="bs-hero-controls">
            <button
              type="button"
              className="bs-hero-control"
              disabled={count < 2 || reducedMotion}
              aria-label={
                manualPaused || reducedMotion
                  ? text.play
                  : text.pause
              }
              aria-pressed={
                manualPaused || reducedMotion
              }
              onClick={() =>
                setManualPaused(
                  (previous) => !previous
                )
              }
            >
              {manualPaused || reducedMotion ? (
                <Play size={16} />
              ) : (
                <Pause size={16} />
              )}
            </button>

            <button
              type="button"
              className="bs-hero-control"
              disabled={count < 2}
              aria-label={text.previous}
              onClick={previousSlide}
            >
              <ChevronLeft
                size={22}
                strokeWidth={1.7}
              />
            </button>

            <button
              type="button"
              className="bs-hero-control"
              disabled={count < 2}
              aria-label={text.next}
              onClick={nextSlide}
            >
              <ChevronRight
                size={22}
                strokeWidth={1.7}
              />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}