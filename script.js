const pairs = [
  ["Angie by BuyChina — выкуп и доставка из Китая в Европу", "Angie by BuyChina — zakup i dostawa z Chin do Europy"],
  ["О нас", "O nas"],
  ["Площадки", "Platformy"],
  ["Как заказать", "Jak zamówić"],
  ["Доставка", "Dostawa"],
  ["Написать в Telegram ↗", "Napisz na Telegram ↗"],
  ["Ваш проводник в мир покупок из Китая", "Twój przewodnik po zakupach z Chin"],
  ["Покупки из Китая. Просто и прозрачно.", "Zakupy z Chin. Prosto i przejrzyście."],
  ["Выкуп товаров с 1688, Taobao, Poizon и Pinduoduo, проверка на нашем складе и доставка в Европу — с личным сопровождением на каждом этапе.", "Zakup produktów z 1688, Taobao, Poizon i Pinduoduo, kontrola w naszym magazynie i dostawa do Europy — z indywidualnym wsparciem na każdym etapie."],
  ["Рассчитать заказ ↗", "Wyceń zamówienie ↗"],
  ["Как это работает ↓", "Jak to działa ↓"],
  ["Проверка перед отправкой", "Kontrola przed wysyłką"],
  ["Понятный расчёт", "Przejrzysta wycena"],
  ["Поддержка в Telegram", "Wsparcie na Telegramie"],
  ["Личный кабинет", "Panel klienta"],
  ["Ваш заказ", "Twoje zamówienie"],
  ["Товар", "Produkt"],
  ["Цена", "Cena"],
  ["Статус", "Status"],
  ["Свитшот oversize", "Bluza oversize"],
  ["Сумка плечевая", "Torebka na ramię"],
  ["Кеды белые", "Białe trampki"],
  ["Выкуплено", "Wykupiono"],
  ["В пути", "W drodze"],
  ["Стоимость товаров", "Wartość produktów"],
  ["Комиссия сервиса", "Prowizja serwisu"],
  ["Предварительный итог", "Wstępne podsumowanie"],
  ["Пример расчёта. Стоимость доставки рассчитывается отдельно.", "Przykładowa kalkulacja. Koszt dostawy obliczany jest osobno."],
  ["Китайские маркетплейсы — ближе, чем кажется.", "Chińskie platformy zakupowe — bliżej, niż myślisz."],
  ["Покупайте с уверенностью", "Kupuj z pewnością"],
  ["ПОЧЕМУ ANGIE", "DLACZEGO ANGIE"],
  ["Внимание к деталям. Контроль на каждом этапе.", "Dbałość o detale. Kontrola na każdym etapie."],
  ["Мы берём на себя коммуникацию с продавцами, выкуп, проверку и организацию доставки. Вы видите, что происходит с заказом, и знаете, за что платите.", "Bierzemy na siebie kontakt ze sprzedawcami, zakup, weryfikację i organizację dostawy. Widzisz, co dzieje się z zamówieniem i wiesz, za co płacisz."],
  ["01 / Качество", "01 / Jakość"],
  ["Проверка товара", "Kontrola produktu"],
  ["Сверяем товар с заказом, проверяем видимые дефекты и при необходимости отправляем фотоотчёт до отправки.", "Sprawdzamy zgodność z zamówieniem, widoczne wady i w razie potrzeby wysyłamy fotorelację przed nadaniem."],
  ["02 / Прозрачность", "02 / Przejrzystość"],
  ["Показываем стоимость товара, курс, комиссию сервиса и отдельно рассчитываем логистику.", "Pokazujemy cenę produktu, kurs waluty, prowizję serwisu oraz osobno wyliczamy logistykę."],
  ["03 / Сопровождение", "03 / Wsparcie"],
  ["Личная поддержка", "Osobista opieka"],
  ["Помогаем найти товар по ссылке или фотографии и остаёмся на связи в Telegram.", "Pomagamy znaleźć produkt po linku lub zdjęciu i pozostajemy w stałym kontakcie na Telegramie."],
  ["НАШИ ПЛОЩАДКИ", "NASZE PLATFORMY"],
  ["Находим нужное в Китае", "Znajdujemy to, czego szukasz w Chinach"],
  ["Работаем с популярными площадками — от повседневных вещей до брендовых товаров.", "Pracujemy z popularnymi platformami — od rzeczy codziennych po produkty markowe."],
  ["О площадке ↗", "O platformie ↗"],
  ["Обувь, одежда и аксессуары. Учитываем особенности площадки и проверки подлинности.", "Obuwie, odzież i akcesoria. Uwzględniamy specyfikę platformy oraz weryfikację autentyczności."],
  ["Широкий выбор повседневных товаров, одежды, аксессуаров и локальных брендов.", "Szeroki wybór artykułów codziennych, ubrań, akcesoriów i lokalnych marek."],
  ["Оптовые предложения, производители и товары напрямую от поставщиков.", "Oferty hurtowe, producenci i towary bezpośrednio od dostawców."],
  ["Повседневные находки и предложения в разных ценовых категориях.", "Codzienne okazje i propozycje w różnych przedziałach cenowych."],
  ["ПРОСТОЙ ПРОЦЕСС", "PROSTY PROCES"],
  ["От ссылки до получения", "Od linku do odbioru"],
  ["Четыре понятных шага — мы сопровождаем заказ и сообщаем об изменении его статуса.", "Cztery proste kroki — nadzorujemy zamówienie i informujemy o każdej zmianie jego statusu."],
  ["Отправьте товар", "Wyślij produkt"],
  ["Пришлите ссылку или фото товара в Telegram. Мы уточним детали и подготовим расчёт.", "Prześlij link lub zdjęcie produktu na Telegram. Ustalimy szczegóły i przygotujemy wycenę."],
  ["Подтвердите и оплатите", "Potwierdź i opłać"],
  ["Согласуем стоимость и условия. После подтверждения организуем выкуп у продавца.", "Uzgodnimy koszty i warunki. Po potwierdzeniu zrealizujemy zakup u sprzedawcy."],
  ["Проверка на складе", "Kontrola w magazynie"],
  ["После поступления проверим соответствие заказа и сообщим о результате.", "Po dostarczeniu do magazynu sprawdzimy zgodność zamówienia i damy Ci znać."],
  ["Отправка в Европу", "Wysyłka do Europy"],
  ["Согласуем доступный способ доставки и передадим информацию для отслеживания.", "Dobierzemy dostępną metodę dostawy i przekażemy numer do śledzenia paczki."],
  ["ДОСТАВКА", "DOSTAWA"],
  ["Из Китая в Европу.", "Z Chin do Europy."],
  ["Подберём доступный маршрут с учётом страны назначения, категории товара, веса и желаемого срока.", "Dobierzemy odpowiednią trasę z uwzględnieniem kraju docelowego, kategorii produktu, wagi oraz oczekiwanego czasu."],
  ["Уточнить доставку ↗", "Zapytaj o dostawę ↗"],
  ["Страны СНГ", "Kraje WNP"],
  ["20–25 дней", "20–25 dni"],
  ["ориентировочный срок доставки*", "orientacyjny czas dostawy*"],
  ["Страны ЕС — 3 тарифа", "Kraje UE — 3 taryfy"],
  ["Авиа:", "Lotnicza:"],
  ["8–12 дней", "8–12 dni"],
  ["Наземный:", "Lądowa:"],
  ["30–35 дней", "30–35 dni"],
  ["Море:", "Morska:"],
  ["55–60 дней", "55–60 dni"],
  ["*Сроки и доступность зависят от направления, товара и выбранного тарифа. Итоговые условия уточняются при расчёте заказа.", "*Terminy i dostępność zależą od kierunku, rodzaju towaru oraz wybranej taryfy. Ostateczne warunki ustalane są przy wycenie zamówienia."],
  ["Частые вопросы", "Częste pytania"],
  ["Если не нашли ответ — напишите нам, и мы поможем разобраться.", "Jeśli nie znalazłeś odpowiedzi — napisz do nas, chętnie pomożemy."],
  ["Как узнать итоговую стоимость заказа?", "Jak poznać ostateczny koszt zamówienia?"],
  ["Отправьте ссылки или фотографии товаров. Мы подготовим расчёт с учётом цены, курса и комиссии. Доставка рассчитывается отдельно.", "Wyślij linki lub zdjęcia produktów. Przygotujemy kalkulację uwzględniającą cenę, kurs i prowizję. Dostawa wyceniana jest osobno."],
  ["Можно ли заказать товар по фотографии?", "Czy można zamówić produkt ze zdjęcia?"],
  ["Да, отправьте фотографию и, если есть, описание желаемого товара. Мы постараемся найти подходящие варианты.", "Tak, prześlij zdjęcie oraz, jeśli masz, opis szukanego produktu. Postaramy się znaleźć odpowiednie oferty."],
  ["Проверяете ли вы товары перед отправкой?", "Czy sprawdzacie produkty przed wysyłką?"],
  ["На складе проводится проверка соответствия заказа и видимых дефектов. Формат фотоотчёта согласуется при оформлении.", "W magazynie sprawdzamy zgodność z zamówieniem oraz widoczne wady. Format fotorelacji ustalamy przy składaniu zamówienia."],
  ["Сколько занимает доставка?", "Ile trwa dostawa?"],
  ["Для стран СНГ ориентировочный срок составляет 20–25 дней. Для стран ЕС доступны 3 тарифа: авиа (8–12 дней), наземный (30–35 дней) и море (55–60 дней). Фактический срок зависит от выбранного маршрута и страны назначения.", "Dla krajów WNP orientacyjny czas dostawy wynosi 20–25 dni. Dla krajów UE dostępne są 3 taryfy: lotnicza (8–12 dni), lądowa (30–35 dni) oraz morska (55–60 dni). Rzeczywisty czas zależy od wybranej trasy i kraju docelowego."],
  ["В какие страны вы доставляете?", "Do jakich krajów realizujecie dostawy?"],
  ["Напишите нам страну и город получения — мы уточним доступные варианты доставки.", "Napisz nam kraj i miasto odbioru — sprawdzimy dostępne opcje dostawy."],
  ["ВАШ ЗАКАЗ НАЧИНАЕТСЯ ЗДЕСЬ", "TWOJE ZAMÓWIENIE ZACZYNA SIĘ TUTAJ"],
  ["Нашли то, что искали?", "Znalazłeś to, czego szukałeś?"],
  ["Отправьте ссылку или фотографию товара. Поможем с поиском и подготовим расчёт.", "Wyślij link lub zdjęcie produktu. Pomożemy w poszukiwaniach i przygotujemy wycenę."],
  ["Выкуп и доставка товаров из Китая в Европу", "Zakup i dostawa towarów z Chin do Europy"]
];

const htmlPairs = [
  ["Покупки из Китая. <em>Просто и прозрачно.</em>", "Zakupy z Chin. <em>Prosto i przejrzyście.</em>"],
  ["Внимание к деталям. <em>Контроль на каждом этапе.</em>", "Dbałość o detale. <em>Kontrola na każdym etapie.</em>"],
  ["Находим нужное <em>в Китае</em>", "Znajdujemy to, czego szukasz <em>w Chinach</em>"],
  ["От ссылки до <em>получения</em>", "Od linku do <em>odbioru</em>"],
  ["Из Китая <em>в Европу.</em>", "Z Chin <em>do Europy.</em>"],
  ["Частые <em>вопросы</em>", "Częste <em>pytania</em>"]
];

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  const langToggle = document.querySelector("#lang-toggle");
  let currentLang = localStorage.getItem("site_lang") || "ru";

  const norm = str => str.replace(/\s+/g, " ").trim();

  function translatePage(lang) {
    const isPl = lang === "pl";
    document.documentElement.lang = lang;

    // 1. Заголовки с <em>
    document.querySelectorAll("h1, h2").forEach(el => {
      const current = norm(el.innerHTML);
      htmlPairs.forEach(([ru, pl]) => {
        if (current === norm(isPl ? ru : pl)) {
          el.innerHTML = isPl ? pl : ru;
        }
      });
    });

    // 2. Все остальные элементы и <title>
    const elements = [document.querySelector("title"), ...document.body.querySelectorAll("*")];
    elements.forEach(el => {
      if (!el || el.id === "lang-toggle") return;

      el.childNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = norm(node.textContent);
          if (!text) return;
          pairs.forEach(([ru, pl]) => {
            if (text === norm(isPl ? ru : pl)) {
              node.textContent = node.textContent.replace(node.textContent.trim(), isPl ? pl : ru);
            }
          });
        }
      });
    });

    if (langToggle) {
      langToggle.textContent = isPl ? "RU" : "PL";
      langToggle.setAttribute("aria-label", isPl ? "Переключить на русский" : "Przełącz na polski");
    }
    localStorage.setItem("site_lang", lang);
    currentLang = lang;
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      translatePage(currentLang === "ru" ? "pl" : "ru");
    });
  }

  if (currentLang === "pl") {
    translatePage("pl");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
});
