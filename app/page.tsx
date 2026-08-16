"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const cuisines = [
  {
    title: "Кавказская кухня",
    text: "Сочные мясные блюда, ароматные специи и блюда на углях.",
    icon: "▲",
  },
  {
    title: "Грузинская кухня",
    text: "Хачапури, хинкали, свежая зелень и лучшие традиции Грузии.",
    icon: "◌",
  },
  {
    title: "Русская кухня",
    text: "Любимые блюда, проверенные временем и вкусом.",
    icon: "✦",
  },
];

const gallery = [
  { label: "Теплый зал", src: "/assets/gallery-a.jpg" },
  { label: "Бархатный зал", src: "/assets/gallery-b.jpg" },
  { label: "Каминная зона", src: "/assets/gallery-c.jpg" },
  { label: "Барная стойка", src: "/assets/gallery-d.jpg" },
];

const dishes = [
  {
    title: "Хачапури по-аджарски",
    text: "Традиционный грузинский рецепт с сыром сулугуни и яйцом.",
    src: "/assets/dish-1.jpg",
  },
  {
    title: "Хинкали",
    text: "Сочные хинкали с мясной начинкой и ароматным бульоном.",
    src: "/assets/dish-2.jpg",
  },
  {
    title: "Шашлык",
    text: "Отборное мясо, приготовленное на углях с душевными специями.",
    src: "/assets/dish-3.jpg",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));

    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <main className="page-shell">
      <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#hero" aria-label="Monte Cristo">
          <span className="brand-mark">M</span>
          <span className="brand-copy">
            <strong>MONTE CRISTO</strong>
            <span>RESTAURANT · PALAZZO</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          <a href="#about">О нас</a>
          <a href="#menu">Меню</a>
          <a href="#gallery">Галерея</a>
          <a href="#contacts">Контакты</a>
          <a className="desktop-booking" href="#booking">
            Бронь
          </a>
        </nav>

        <button
          className="burger"
          type="button"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <section className="hero section" id="hero">
        <div
          className="hero-art"
          aria-hidden="true"
          style={
            {
              backgroundImage:
                "linear-gradient(90deg, rgba(10, 4, 4, 0.94) 0%, rgba(10, 4, 4, 0.9) 42%, rgba(10, 4, 4, 0.72) 58%, rgba(10, 4, 4, 0.2) 100%), url('/assets/hero-right.jpg')",
            } as CSSProperties
          }
        />
        <div className="section-inner hero-grid">
          <div className="eyebrow" data-reveal>
            Ресторан с историей
          </div>
          <h1 data-reveal>
            Monte
            <br />
            Cristo
          </h1>
          <p className="lead" data-reveal>
            Больше, чем ресторан. Уютная атмосфера, блюда кавказской, грузинской
            и русской кухни и теплый прием для каждого гостя.
          </p>

          <div className="hero-actions" data-reveal>
            <a className="button button-primary" href="#booking">
              Забронировать столик
            </a>
            <a className="button button-link" href="#menu">
              Посмотреть меню
            </a>
          </div>

          <div className="pager" aria-label="Слайды" data-reveal>
            <span className="is-active">01</span>
            <span>02</span>
            <span>03</span>
          </div>
        </div>
      </section>

      <section className="section section-light" id="about">
        <div className="section-inner split">
          <div className="stack" data-reveal>
            <div className="eyebrow eyebrow-dark">О нас</div>
            <h2>Традиции гостеприимства и вкус настоящей кухни</h2>
            <p>
              Monte Cristo — это место, где сочетаются домашний уют,
              внимательный сервис и богатая гастрономическая культура.
            </p>
            <p>
              Мы бережно сохраняем традиции и создаём атмосферу, в которую
              хочется возвращаться.
            </p>
            <a className="button button-outline" href="#contacts">
              Узнать больше
            </a>
          </div>

          <figure className="photo-frame about-frame" aria-hidden="true" data-reveal>
            <div
              className="photo-fill photo-fill-wide"
              style={{ backgroundImage: "url('/assets/about-photo.jpg')" }}
            />
          </figure>
        </div>
      </section>

      <section className="section section-wine" id="menu">
        <div className="section-inner">
          <div className="section-head" data-reveal>
            <div className="eyebrow">Наша кухня</div>
            <h2>Три направления, один характер</h2>
          </div>

          <div className="cuisine-grid">
            {cuisines.map((item, index) => (
              <article
                className="cuisine-card"
                key={item.title}
                data-reveal
                style={{ "--delay": `${index * 90}ms` } as CSSProperties}
              >
                <div className="cuisine-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="center-row">
            <a className="button button-primary button-wide" href="#gallery">
              Смотреть меню
            </a>
          </div>
        </div>
      </section>

      <section className="section section-light" id="gallery">
        <div className="section-inner">
          <div className="section-head" data-reveal>
            <div className="eyebrow eyebrow-dark">Атмосфера</div>
            <h2>Уют в каждой детали</h2>
          </div>

          <div className="gallery-row" aria-label="Галерея интерьеров">
            {gallery.map((item, index) => (
              <article
                className={`gallery-card gallery-card-${index + 1}`}
                key={item.label}
                data-reveal
                style={{ "--delay": `${index * 110}ms`, backgroundImage: `url('${item.src}')` } as CSSProperties}
              >
                <span>{item.label}</span>
              </article>
            ))}
          </div>

          <div className="dots" aria-hidden="true">
            <span className="active" />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <section className="section section-light section-menu" id="specials">
        <div className="section-inner">
          <div className="section-head" data-reveal>
            <div className="eyebrow eyebrow-dark">Фирменные блюда</div>
            <h2>Попробуйте лучшее</h2>
          </div>

          <div className="dish-grid">
            {dishes.map((dish, index) => (
              <article
                className="dish-card"
                key={dish.title}
                data-reveal
                style={{ "--delay": `${index * 110}ms` } as CSSProperties}
              >
                <div
                  className="dish-photo"
                  aria-hidden="true"
                  style={{ backgroundImage: `url('${dish.src}')` }}
                />
                <div className="dish-copy">
                  <h3>{dish.title}</h3>
                  <p>{dish.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-booking" id="booking">
        <div className="section-inner booking-grid">
          <div className="booking-copy" data-reveal>
            <div className="eyebrow">Бронирование</div>
            <h2>Забронируйте столик заранее</h2>
            <p>
              Мы рекомендуем бронировать столики заранее, особенно в выходные и
              праздничные дни.
            </p>
            <a className="button button-primary" href="#contacts">
              Забронировать столик
            </a>
          </div>

          <div
            className="booking-photo"
            aria-hidden="true"
            data-reveal
            style={{ backgroundImage: "url('/assets/booking.jpg')" }}
          />
        </div>
      </section>

      <section className="section section-light" id="contacts">
        <div className="section-inner contacts-grid">
          <div data-reveal>
            <div className="eyebrow eyebrow-dark">Контакты</div>
            <h2>Мы ждём вас</h2>
            <ul className="contact-list">
              <li>📍 Bieberer Straße 61, 63065 Offenbach am Main</li>
              <li>📞 +49 (0)69 80 90 68 76</li>
              <li>✉️ info@restaurant-montecristo.de</li>
            </ul>
          </div>

          <div data-reveal>
            <div className="eyebrow eyebrow-dark">Часы работы</div>
            <div className="hours-grid">
              <span>Чт – Пт</span>
              <span>18:00 – 23:00</span>
              <span>Сб</span>
              <span>18:00 – 01:00</span>
              <span>Вс</span>
              <span>18:00 – 22:30</span>
            </div>
          </div>

          <div className="map-card" aria-label="Карта" data-reveal>
            <iframe
              title="Monte Cristo на Google Maps"
              className="map-embed"
              src="https://www.google.com/maps?q=Bieberer%20Stra%C3%9Fe%2061%2C%2063065%20Offenbach%20am%20Main&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-overlay">
              <span className="map-label">Google Maps</span>
              <span>Bieberer Straße 61, Offenbach am Main</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="section-inner footer-grid" data-reveal>
          <div className="footer-brand">
            <span className="brand-mark">M</span>
            <div>
              <strong>MONTE CRISTO</strong>
              <span>RESTAURANT · PALAZZO</span>
            </div>
          </div>

          <div className="footer-links">
            <a href="#about">О нас</a>
            <a href="#menu">Меню</a>
            <a href="#gallery">Галерея</a>
            <a href="#contacts">Контакты</a>
          </div>

          <p className="copyright">© 2024 Monte Cristo. Все права защищены.</p>
        </div>
      </footer>

      <div className={`drawer ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <button
          className="drawer-backdrop"
          type="button"
          aria-label="Закрыть меню"
          onClick={() => setMenuOpen(false)}
        />
        <aside className="drawer-panel">
          <button
            className="drawer-close"
            type="button"
            aria-label="Закрыть меню"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>

          <a className="brand drawer-brand" href="#hero" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">M</span>
            <span className="brand-copy">
              <strong>MONTE CRISTO</strong>
              <span>РЕСТОРАН</span>
            </span>
          </a>

          <nav className="drawer-nav">
            <a href="#about" onClick={() => setMenuOpen(false)}>
              О нас
            </a>
            <a href="#menu" onClick={() => setMenuOpen(false)}>
              Меню
            </a>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>
              Галерея
            </a>
            <a href="#contacts" onClick={() => setMenuOpen(false)}>
              Контакты
            </a>
          </nav>

          <a
            className="button button-primary drawer-button"
            href="#booking"
            onClick={() => setMenuOpen(false)}
          >
            Забронировать столик
          </a>

          <div className="drawer-contact">
            <span>📍 Bieberer Straße 61</span>
            <span>📞 +49 (0)69 80 90 68 76</span>
            <span>✉️ info@restaurant-montecristo.de</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
