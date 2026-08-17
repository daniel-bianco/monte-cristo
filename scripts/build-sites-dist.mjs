import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, "dist");
const serverDir = join(dist, "server");
const assetsDir = join(dist, "assets");
const assetBase =
  "https://raw.githubusercontent.com/daniel-bianco/monte-cristo/main/public/assets";

rmSync(dist, { recursive: true, force: true });
mkdirSync(serverDir, { recursive: true });
mkdirSync(assetsDir, { recursive: true });

[
  "monte-cristo-logo.jpg",
  "hero-restaurant-interior.jpg",
  "about-photo.jpg",
  "gallery-a.jpg",
  "gallery-b.jpg",
  "gallery-c.jpg",
  "gallery-d.jpg",
  "dish-khachapuri.jpg",
  "dish-khinkali.jpg",
  "dish-shashlik.jpg",
  "booking-table.jpg",
].forEach((asset) => {
  cpSync(join(root, "public", "assets", asset), join(assetsDir, asset));
});

const css = readFileSync(join(root, "app", "globals.css"), "utf8").replaceAll(
  "url('/assets/",
  `url('${assetBase}/`,
);

const html = String.raw`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Monte Cristo Restaurant Palazzo</title>
  <meta name="description" content="Русская, грузинская и кавказская кухня в ресторане Monte Cristo в Offenbach am Main." />
  <style>${css}</style>
</head>
<body>
  <main class="page-shell">
    <header class="topbar is-scrolled">
      <nav class="nav-group nav-left" aria-label="Навигация слева">
        <a href="#about">О нас</a>
        <a href="#menu">Кухня</a>
      </nav>
      <a class="site-logo" href="#hero" aria-label="Monte Cristo">
        <img src="${assetBase}/monte-cristo-logo.jpg" alt="Monte Cristo" />
      </a>
      <nav class="nav-group nav-right" aria-label="Навигация справа">
        <a href="#gallery">Галерея</a>
        <a href="#contacts">Контакты</a>
        <a class="nav-booking" href="#booking">Бронь</a>
      </nav>
    </header>

    <section class="hero section" id="hero" style="--hero-image:url('${assetBase}/hero-restaurant-interior.jpg')">
      <div class="section-inner hero-center">
        <div class="eyebrow is-visible" data-reveal>Restaurant Palazzo</div>
        <h1 class="is-visible" data-reveal>Ресторан для теплого вечера</h1>
        <p class="lead is-visible" data-reveal>Monte Cristo соединяет русскую, грузинскую и кавказскую кухню с камерной атмосферой, внимательным сервисом и живым вкусом блюд.</p>
        <div class="hero-actions is-visible" data-reveal>
          <a class="button button-primary" href="#booking">Забронировать столик</a>
          <a class="button button-ghost" href="#specials">Бестселлеры</a>
        </div>
        <div class="hero-highlights is-visible" data-reveal>
          <span>Кавказские, грузинские и русские специалитеты</span>
          <span>Уютный зал для ужина, встреч и праздников</span>
          <span>Бронирование столиков в Offenbach am Main</span>
        </div>
      </div>
    </section>

    <section class="section section-light" id="about">
      <div class="section-inner split split-reversed">
        <div class="stack stack-soft is-visible" data-reveal>
          <div class="eyebrow eyebrow-dark">О нас</div>
          <h2>Традиции гостеприимства и вкус настоящей кухни</h2>
          <p>Monte Cristo - место, где домашний уют, внимательный сервис и богатая гастрономическая культура работают как одно целое.</p>
          <p>Здесь удобно собраться семьей, провести деловую встречу или устроить праздник без лишней суеты.</p>
          <div class="about-pills">
            <span>Семейные ужины</span>
            <span>Деловые встречи</span>
            <span>Праздничные вечера</span>
          </div>
          <a class="button button-outline" href="#contacts">Узнать больше</a>
        </div>
        <figure class="about-media is-visible" aria-hidden="true" data-reveal>
          <div class="about-photo" style="background-image:url('${assetBase}/about-photo.jpg')"></div>
          <figcaption class="about-caption">Неспешный ужин, мягкий свет и атмосфера, в которую хочется возвращаться.</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section-wine" id="menu">
      <div class="section-inner">
        <div class="section-head is-visible" data-reveal>
          <div class="eyebrow">Наша кухня</div>
          <h2>Три направления, один характер</h2>
          <p class="section-intro">В меню собраны блюда, которые держатся на понятном вкусе, правильной подаче и щедрой ресторанной традиции.</p>
        </div>
        <div class="cuisine-grid">
          <article class="cuisine-card is-visible" data-reveal>
            <div class="cuisine-icon" aria-hidden="true">🍖</div>
            <span class="cuisine-accent">На углях</span>
            <h3>Кавказская кухня</h3>
            <p>Блюда на углях, пряные маринады, зелень и насыщенный вкус южного застолья.</p>
          </article>
          <article class="cuisine-card is-visible" data-reveal>
            <div class="cuisine-icon" aria-hidden="true">🥟</div>
            <span class="cuisine-accent">Хинкали</span>
            <h3>Грузинская кухня</h3>
            <p>Хинкали, хачапури, сыр, травы и рецепты, которые узнаются с первого аромата.</p>
          </article>
          <article class="cuisine-card is-visible" data-reveal>
            <div class="cuisine-icon" aria-hidden="true">🥧</div>
            <span class="cuisine-accent">Пироги</span>
            <h3>Русская кухня</h3>
            <p>Домашние блюда, пироги, блины и десерты для спокойного семейного вечера.</p>
          </article>
        </div>
        <div class="center-row is-visible" data-reveal>
          <a class="button button-primary button-wide" href="#specials">Смотреть бестселлеры</a>
        </div>
      </div>
    </section>

    <section class="section section-light" id="gallery">
      <div class="section-inner">
        <div class="section-head is-visible" data-reveal>
          <div class="eyebrow eyebrow-dark">Атмосфера</div>
          <h2>Уют в каждой детали</h2>
          <p class="section-intro">Небольшой маршрут по залам, свету и деталям, которые собирают настроение вечера.</p>
        </div>
        <div class="gallery-grid" aria-label="Галерея интерьеров">
          <article class="gallery-card gallery-card-1 is-visible" data-reveal style="background-image:url('${assetBase}/gallery-a.jpg')"><span>Теплый зал</span></article>
          <article class="gallery-card gallery-card-2 is-visible" data-reveal style="background-image:url('${assetBase}/gallery-b.jpg')"><span>Бархатный зал</span></article>
          <article class="gallery-card gallery-card-3 is-visible" data-reveal style="background-image:url('${assetBase}/gallery-c.jpg')"><span>Каминная зона</span></article>
          <article class="gallery-card gallery-card-4 is-visible" data-reveal style="background-image:url('${assetBase}/gallery-d.jpg')"><span>Барная стойка</span></article>
        </div>
      </div>
    </section>

    <section class="section section-light section-menu" id="specials">
      <div class="section-inner">
        <div class="section-head is-visible" data-reveal>
          <div class="eyebrow eyebrow-dark">Бестселлеры</div>
          <h2>Блюда, ради которых возвращаются</h2>
          <p class="section-intro">Реальные фотографии и понятный акцент на главном: хачапури, хинкали и шашлык.</p>
        </div>
        <div class="dish-grid">
          <article class="dish-card is-visible" data-reveal>
            <div class="dish-photo" aria-hidden="true" style="background-image:url('${assetBase}/dish-khachapuri.jpg')"></div>
            <div class="dish-copy"><span>Бестселлер</span><h3>Хачапури по-аджарски</h3><p>Горячая лодочка с сыром, сливочным маслом и желтком в центре.</p></div>
          </article>
          <article class="dish-card is-visible" data-reveal>
            <div class="dish-photo" aria-hidden="true" style="background-image:url('${assetBase}/dish-khinkali.jpg')"></div>
            <div class="dish-copy"><span>Бестселлер</span><h3>Хинкали</h3><p>Сочные грузинские хинкали с плотным бульоном и ароматной начинкой.</p></div>
          </article>
          <article class="dish-card is-visible" data-reveal>
            <div class="dish-photo" aria-hidden="true" style="background-image:url('${assetBase}/dish-shashlik.jpg')"></div>
            <div class="dish-copy"><span>Бестселлер</span><h3>Шашлык</h3><p>Румяное мясо с огня, подача с овощами, зеленью и соусами.</p></div>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-booking" id="booking">
      <div class="section-inner booking-grid">
        <div class="booking-copy is-visible" data-reveal>
          <div class="eyebrow">Бронирование</div>
          <h2>Забронируйте столик заранее</h2>
          <p>Для выходных, праздников и больших компаний лучше оставить заявку заранее: так мы подготовим удобный стол и спокойный вечер.</p>
          <a class="button button-primary" href="tel:+496980906876">Позвонить</a>
        </div>
        <div class="booking-photo is-visible" aria-label="Сервированный стол с бокалами" role="img" data-reveal style="background-image:url('${assetBase}/booking-table.jpg')"></div>
      </div>
    </section>

    <section class="section section-light" id="contacts">
      <div class="section-inner contacts-layout">
        <div class="contacts-copy is-visible" data-reveal>
          <div class="eyebrow eyebrow-dark">Контакты</div>
          <h2>Мы ждём вас</h2>
          <div class="contact-card-grid">
            <a class="contact-card" href="https://www.google.com/maps?q=Bieberer%20Stra%C3%9Fe%2061%2C%2063065%20Offenbach%20am%20Main"><span>Адрес</span><strong>Bieberer Straße 61, 63065 Offenbach am Main</strong></a>
            <a class="contact-card" href="tel:+496980906876"><span>Телефон</span><strong>+49 (0)69 80 90 68 76</strong></a>
            <a class="contact-card" href="mailto:info@restaurant-montecristo.de"><span>Email</span><strong>info@restaurant-montecristo.de</strong></a>
          </div>
        </div>
        <div class="hours-panel is-visible" data-reveal>
          <div class="eyebrow eyebrow-dark">Часы работы</div>
          <div class="hours-grid">
            <div class="hours-row"><span>Чт - Пт</span><strong>18:00 - 23:00</strong></div>
            <div class="hours-row"><span>Сб</span><strong>18:00 - 01:00</strong></div>
            <div class="hours-row"><span>Вс</span><strong>18:00 - 22:30</strong></div>
          </div>
          <a class="button button-outline" href="#booking">Забронировать</a>
        </div>
        <div class="map-card is-visible" aria-label="Карта" data-reveal>
          <iframe title="Monte Cristo на Google Maps" class="map-embed" src="https://www.google.com/maps?q=Bieberer%20Stra%C3%9Fe%2061%2C%2063065%20Offenbach%20am%20Main&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          <div class="map-overlay"><span class="map-label">Google Maps</span><span>Bieberer Straße 61, Offenbach am Main</span></div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="section-inner footer-grid is-visible" data-reveal>
        <a class="footer-logo" href="#hero" aria-label="Monte Cristo"><img src="${assetBase}/monte-cristo-logo.jpg" alt="Monte Cristo" /></a>
        <nav class="footer-links" aria-label="Навигация в футере">
          <a href="#about">О нас</a>
          <a href="#menu">Кухня</a>
          <a href="#gallery">Галерея</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <p class="copyright">© 2026 Monte Cristo. Все права защищены.</p>
      </div>
    </footer>
  </main>
</body>
</html>`;

const worker = String.raw`const html = ${JSON.stringify(html)};

const contentTypes = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

function contentType(pathname) {
  const match = pathname.match(/\.[^.]+$/);
  return match ? contentTypes[match[0].toLowerCase()] || "application/octet-stream" : "text/plain";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/assets/") && env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.status !== 404) {
        return new Response(assetResponse.body, {
          status: assetResponse.status,
          headers: {
            "content-type": assetResponse.headers.get("content-type") || contentType(url.pathname),
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      }
    }

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=0, must-revalidate",
      },
    });
  },
};
`;

writeFileSync(join(serverDir, "index.js"), worker);
