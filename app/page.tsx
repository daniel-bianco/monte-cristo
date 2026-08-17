"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const navLeft = [
  { label: "О нас", href: "#about" },
  { label: "Кухня", href: "#menu" },
];

const navRight = [
  { label: "Галерея", href: "#gallery" },
  { label: "Контакты", href: "#contacts" },
];

const heroHighlights = [
  "Кавказские, грузинские и русские специалитеты",
  "Уютный зал для ужина, встреч и праздников",
  "Бронирование столиков в Offenbach am Main",
];

const cuisines = [
  {
    title: "Кавказская кухня",
    text: "Блюда на углях, пряные маринады, зелень и насыщенный вкус южного застолья.",
    icon: "🍖",
    accent: "На углях",
  },
  {
    title: "Грузинская кухня",
    text: "Хинкали, хачапури, сыр, травы и рецепты, которые узнаются с первого аромата.",
    icon: "🥟",
    accent: "Хинкали",
  },
  {
    title: "Русская кухня",
    text: "Домашние блюда, пироги, блины и десерты для спокойного семейного вечера.",
    icon: "🥧",
    accent: "Пироги",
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
    text: "Горячая лодочка с сыром, сливочным маслом и желтком в центре.",
    src: "/assets/dish-khachapuri.jpg",
  },
  {
    title: "Хинкали",
    text: "Сочные грузинские хинкали с плотным бульоном и ароматной начинкой.",
    src: "/assets/dish-khinkali.jpg",
  },
  {
    title: "Шашлык",
    text: "Румяное мясо с огня, подача с овощами, зеленью и соусами.",
    src: "/assets/dish-shashlik.jpg",
  },
];

const contactCards = [
  {
    label: "Адрес",
    value: "Bieberer Straße 61, 63065 Offenbach am Main",
    href: "https://www.google.com/maps?q=Bieberer%20Stra%C3%9Fe%2061%2C%2063065%20Offenbach%20am%20Main",
  },
  {
    label: "Телефон",
    value: "+49 (0)69 80 90 68 76",
    href: "tel:+496980906876",
  },
  {
    label: "Email",
    value: "info@restaurant-montecristo.de",
    href: "mailto:info@restaurant-montecristo.de",
  },
];

const hours = [
  ["Чт - Пт", "18:00 - 23:00"],
  ["Сб", "18:00 - 01:00"],
  ["Вс", "18:00 - 22:30"],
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="page-shell">
      <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="nav-group nav-left" aria-label="Навигация слева">
          {navLeft.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="site-logo" href="#hero" aria-label="Monte Cristo">
          <img src="/assets/monte-cristo-logo.jpg" alt="Monte Cristo" />
        </a>

        <nav className="nav-group nav-right" aria-label="Навигация справа">
          {navRight.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
          <a className="nav-booking" href="#booking">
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

      <section
        className="hero section"
        id="hero"
        style={
          {
            "--hero-image": "url('/assets/hero-restaurant-interior.jpg')",
          } as CSSProperties
        }
      >
        <div className="section-inner hero-center">
          <div className="eyebrow" data-reveal>
            Restaurant Palazzo
          </div>
          <h1 data-reveal>Ресторан для теплого вечера</h1>
          <p className="lead" data-reveal>
            Monte Cristo соединяет русскую, грузинскую и кавказскую кухню с
            камерной атмосферой, внимательным сервисом и живым вкусом блюд.
          </p>

          <div className="hero-actions" data-reveal>
            <a className="button button-primary" href="#booking">
              Забронировать столик
            </a>
            <a className="button button-ghost" href="#specials">
              Бестселлеры
            </a>
          </div>

          <div className="hero-highlights" data-reveal>
            {heroHighlights.map((item, index) => (
              <span
                key={item}
                style={{ "--delay": `${index * 90}ms` } as CSSProperties}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" id="about">
        <div className="section-inner split split-reversed">
          <div className="stack stack-soft" data-reveal>
            <div className="eyebrow eyebrow-dark">О нас</div>
            <h2>Традиции гостеприимства и вкус настоящей кухни</h2>
            <p>
              Monte Cristo - место, где домашний уют, внимательный сервис и
              богатая гастрономическая культура работают как одно целое.
            </p>
            <p>
              Здесь удобно собраться семьей, провести деловую встречу или
              устроить праздник без лишней суеты.
            </p>

            <div className="about-pills">
              <span>Семейные ужины</span>
              <span>Деловые встречи</span>
              <span>Праздничные вечера</span>
            </div>

            <a className="button button-outline" href="#contacts">
              Узнать больше
            </a>
          </div>

          <figure className="about-media" aria-hidden="true" data-reveal>
            <div
              className="about-photo"
              style={{ backgroundImage: "url('/assets/about-photo.jpg')" }}
            />
            <figcaption className="about-caption">
              Неспешный ужин, мягкий свет и атмосфера, в которую хочется
              возвращаться.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-wine" id="menu">
        <div className="section-inner">
          <div className="section-head" data-reveal>
            <div className="eyebrow">Наша кухня</div>
            <h2>Три направления, один характер</h2>
            <p className="section-intro">
              В меню собраны блюда, которые держатся на понятном вкусе,
              правильной подаче и щедрой ресторанной традиции.
            </p>
          </div>

          <div className="cuisine-grid">
            {cuisines.map((item, index) => (
              <article
                className="cuisine-card"
                key={item.title}
                data-reveal
                style={{ "--delay": `${index * 90}ms` } as CSSProperties}
              >
                <div className="cuisine-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <span className="cuisine-accent">{item.accent}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="center-row" data-reveal>
            <a className="button button-primary button-wide" href="#specials">
              Смотреть бестселлеры
            </a>
          </div>
        </div>
      </section>

      <section className="section section-light" id="gallery">
        <div className="section-inner">
          <div className="section-head" data-reveal>
            <div className="eyebrow eyebrow-dark">Атмосфера</div>
            <h2>Уют в каждой детали</h2>
            <p className="section-intro">
              Небольшой маршрут по залам, свету и деталям, которые собирают
              настроение вечера.
            </p>
          </div>

          <div className="gallery-grid" aria-label="Галерея интерьеров">
            {gallery.map((item, index) => (
              <article
                className={`gallery-card gallery-card-${index + 1}`}
                key={item.label}
                data-reveal
                style={{
                  "--delay": `${index * 110}ms`,
                  backgroundImage: `url('${item.src}')`,
                } as CSSProperties}
              >
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light section-menu" id="specials">
        <div className="section-inner">
          <div className="section-head" data-reveal>
            <div className="eyebrow eyebrow-dark">Бестселлеры</div>
            <h2>Блюда, ради которых возвращаются</h2>
            <p className="section-intro">
              Реальные фотографии и понятный акцент на главном: хачапури,
              хинкали и шашлык.
            </p>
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
                  <span>Бестселлер</span>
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
              Для выходных, праздников и больших компаний лучше оставить заявку
              заранее: так мы подготовим удобный стол и спокойный вечер.
            </p>
            <a className="button button-primary" href="tel:+496980906876">
              Позвонить
            </a>
          </div>

          <div
            className="booking-photo"
            aria-label="Сервированный стол с бокалами"
            role="img"
            data-reveal
            style={{ backgroundImage: "url('/assets/booking-table.jpg')" }}
          />
        </div>
      </section>

      <section className="section section-light" id="contacts">
        <div className="section-inner contacts-layout">
          <div className="contacts-copy" data-reveal>
            <div className="eyebrow eyebrow-dark">Контакты</div>
            <h2>Мы ждём вас</h2>
            <div className="contact-card-grid">
              {contactCards.map((item) => (
                <a className="contact-card" href={item.href} key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </a>
              ))}
            </div>
          </div>

          <div className="hours-panel" data-reveal>
            <div className="eyebrow eyebrow-dark">Часы работы</div>
            <div className="hours-grid">
              {hours.map(([day, time]) => (
                <div className="hours-row" key={day}>
                  <span>{day}</span>
                  <strong>{time}</strong>
                </div>
              ))}
            </div>
            <a className="button button-outline" href="#booking">
              Забронировать
            </a>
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
          <a className="footer-logo" href="#hero" aria-label="Monte Cristo">
            <img src="/assets/monte-cristo-logo.jpg" alt="Monte Cristo" />
          </a>
          <nav className="footer-links" aria-label="Навигация в футере">
            <a href="#about">О нас</a>
            <a href="#menu">Кухня</a>
            <a href="#gallery">Галерея</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <p className="copyright">© 2026 Monte Cristo. Все права защищены.</p>
        </div>
      </footer>

      <div className={`drawer ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <button
          className="drawer-backdrop"
          type="button"
          aria-label="Закрыть меню"
          onClick={closeMenu}
        />
        <aside className="drawer-panel">
          <button
            className="drawer-close"
            type="button"
            aria-label="Закрыть меню"
            onClick={closeMenu}
          >
            ×
          </button>

          <a className="drawer-logo" href="#hero" onClick={closeMenu}>
            <img src="/assets/monte-cristo-logo.jpg" alt="Monte Cristo" />
          </a>

          <nav className="drawer-nav">
            {[...navLeft, ...navRight, { label: "Бронь", href: "#booking" }].map(
              (item) => (
                <a href={item.href} key={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="drawer-contact">
            <a href="https://www.google.com/maps?q=Bieberer%20Stra%C3%9Fe%2061%2C%2063065%20Offenbach%20am%20Main">
              Bieberer Straße 61
            </a>
            <a href="tel:+496980906876">+49 (0)69 80 90 68 76</a>
            <a href="mailto:info@restaurant-montecristo.de">
              info@restaurant-montecristo.de
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
