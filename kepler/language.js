// Translations are trusted static copy; only these strings can become markup.
(() => {
  'use strict';
  const copy = {
  "copyright": {"ko": "© 2026 Kepler · 케플러", "en": "© 2026 Kepler"},
  "title": {
    "ko": "Kepler — 일상에 작은 여유를.",
    "en": "Kepler — A little space for everyday life."
  },
  "description": {
    "ko": "Kepler는 일상에 작은 여유를 만드는 독립 앱 스튜디오입니다. Plander, Sudoku: Cosmos, Nonogram: Cosmos, Mahjong: Cosmos, 책뭉치를 만나보세요.",
    "en": "Kepler is an independent app studio making a little space for everyday life. Discover Plander, Sudoku: Cosmos, Nonogram: Cosmos, Mahjong: Cosmos, and Puffball Books."
  },
  "ogDescription": {
    "ko": "일상을 정리하고, 생각에 잠시 여유를. Plander, Cosmos 시리즈, 책뭉치를 만드는 독립 앱 스튜디오.",
    "en": "Organize your day. Give your mind a little room. The independent studio behind Plander, the Cosmos series and Puffball Books."
  },
  "skip": {
    "ko": "본문으로 이동",
    "en": "Skip to content"
  },
  "home": {
    "ko": "Kepler 홈",
    "en": "Kepler home"
  },
  "nav": {
    "ko": "주 메뉴",
    "en": "Main navigation"
  },
  "intro": {
    "ko": "하루를 정리하고, 생각에 잠시 여유를.<br>케플러는 일상에 자연스럽게 스며드는 앱을 만듭니다.",
    "en": "Organize your day. Give your mind a little room.<br>We make apps that feel at home in everyday life."
  },
  "ourApps": {
    "ko": "우리의 앱 <span aria-hidden=\"true\">↓</span>",
    "en": "Explore our apps <span aria-hidden=\"true\">↓</span>"
  },
  "appsTitle": {
    "ko": "작은 앱, 더 넓은 일상.",
    "en": "Small apps. More room for life."
  },
  "released": {
    "ko": "<i></i>iOS · Android 출시",
    "en": "<i></i>Available on iOS & Android"
  },
  "icon": {
    "ko": "Plander 앱 아이콘",
    "en": "Plander app icon"
  },
  "planderHeadline": {
    "ko": "오늘의 계획을,<br>나만의 리듬으로.",
    "en": "Plan your day.<br>Find your rhythm."
  },
  "planderDescription": {
    "ko": "한눈에 들어오는 캘린더로 일정을 살펴보고,<br class=\"desktop-break\"> 색상으로 구분해 하루를 차분하게 정리하세요.",
    "en": "See your schedule at a glance.<br class=\"desktop-break\"> Bring a little order to your day with color-coded plans."
  },
  "download": {
    "ko": "App Store에서 다운로드",
    "en": "Download on the App Store"
  },
  "googlePlay": {
    "ko": "Google Play에서 다운로드",
    "en": "Get it on Google Play"
  },
  "privacy": {
    "ko": "개인정보처리방침 <span aria-hidden=\"true\">↗</span>",
    "en": "Privacy policy <span aria-hidden=\"true\">↗</span>"
  },
  "screenshot": {
    "ko": "Plander의 실제 iOS 화면. 월간 캘린더에 색상별 일정이 표시되고 아래에 선택한 날의 일정 목록이 이어집니다.",
    "en": "Plander on iOS: a monthly calendar with color-coded events and a list of plans for the selected day below."
  },
  "cosmosNext": {
    "ko": "숫자와 칸, 마작패 사이의 작은 몰입.",
    "en": "A little focus, between numbers, squares and tiles."
  },
  "libraryOpen": {
    "ko": "이제 문을 연, 작은 서재.",
    "en": "A little library, now open."
  },
  "puffballIcon": {
    "ko": "책뭉치 앱 아이콘",
    "en": "Puffball Books app icon"
  },
  "puffballName": {
    "ko": "책뭉치",
    "en": "Puffball Books"
  },
  "puffballHeadline": {
    "ko": "다 읽은 책이 쌓이면,<br>손님이 찾아와요.",
    "en": "Finish a book,<br>and a guest drops by."
  },
  "puffballDescription": {
    "ko": "읽은 책을 기록하면 작은 서재가 채워지고,<br class=\"desktop-break\"> 털뭉치 동물 손님들이 하나씩 놀러 와요.",
    "en": "Log your reading to fill a little library,<br class=\"desktop-break\"> and fluffy animal guests come to visit one by one."
  },
  "puffballScreenshot": {
    "ko": "책뭉치의 실제 iOS 화면. 책장과 창가가 있는 작은 서재에 부엉이 서재지기와 털뭉치 동물 손님들이 앉아 책을 읽고, 아래에 지금 읽는 책 카드가 있습니다.",
    "en": "Puffball Books on iOS: a little library with bookshelves and a window, where the owl librarian and fluffy animal guests sit and read, above a card for the book you're reading."
  },
  "puffballScreenshotSrc": {
    "ko": "assets/puffball-books-library.png",
    "en": "assets/puffball-books-library-en.png"
  },
  "puffballCaption": {
    "ko": "책뭉치 · iOS",
    "en": "Puffball Books · iOS"
  },
  "sudoku": {
    "ko": "숫자 사이에서 찾는 잠깐의 몰입.<br>이제 iOS와 Android에서 만나보세요.",
    "en": "Find a moment of focus between the numbers.<br>Now available on iOS & Android."
  },
  "nonogram": {
    "ko": "한 칸씩 채워가는 발견의 즐거움.<br>이제 iOS와 Android에서 만나보세요.",
    "en": "The joy of discovery, one square at a time.<br>Now available on iOS & Android."
  },
  "mahjong": {
    "ko": "패를 짝지으며 떠나는 조용한 우주 여행.<br>곧 iOS와 Android에서 만나요.",
    "en": "A quiet voyage through the stars, one matched pair at a time.<br>Coming soon to iOS & Android."
  },
  "awaiting": {
    "ko": "iOS · Android 출시 대기 중",
    "en": "Coming soon to iOS & Android"
  },
  "studioTitle": {
    "ko": "일상의 작은 순간을<br>조금 더 좋게.",
    "en": "Making everyday moments<br>a little better."
  },
  "studioDescription": {
    "ko": "잘 정돈된 하루, 퍼즐 하나에 집중하는 시간, 책 한 권의 여유.<br>케플러는 익숙한 순간을 더 편안하고 즐겁게 만드는<br class=\"desktop-break\"> 독립 앱 스튜디오입니다.",
    "en": "A well-planned day. A quiet moment with a puzzle or a book.<br>Kepler is an independent app studio making familiar moments<br class=\"desktop-break\"> a little more comfortable and enjoyable."
  },
  "contactTitle": {
    "ko": "더 나은 앱은,<br>당신의 이야기에서.",
    "en": "Better apps begin<br>with your story."
  },
  "contactDescription": {
    "ko": "앱 사용 중 궁금한 점이나 제안이 있나요?<br>사용 중인 앱 이름과 함께 메일을 보내주세요.",
    "en": "Have a question or an idea to share?<br>Send us a message and let us know which app you’re using."
  },
  "top": {
    "ko": "Kepler 맨 위로",
    "en": "Kepler back to top"
  },
  "footerPrivacy": {
    "ko": "Plander 개인정보처리방침",
    "en": "Plander privacy policy"
  },
  "languageLabel": {
    "ko": "언어 선택",
    "en": "Select language"
  }
};
  const storageKey = 'kepler.language';
  const select = document.getElementById('language');
  const control = document.querySelector('.language-control');
  if (!select || !control) return;

  function applyLanguage(language) {
    const locale = language === 'en' ? 'en' : 'ko';
    document.documentElement.lang = locale;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const entry = copy[element.dataset.i18n];
      if (entry) element.innerHTML = entry[locale];
    });
    ['content', 'aria-label', 'alt', 'src'].forEach(attribute => {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
        const entry = copy[element.getAttribute(`data-i18n-${attribute}`)];
        if (entry) element.setAttribute(attribute, entry[locale]);
      });
    });
    select.value = locale;
  }

  const browserLanguage = navigator.languages?.[0] || navigator.language || 'en';
  let preferred = /^ko(?:-|$)/i.test(browserLanguage) ? 'ko' : 'en';
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'ko' || saved === 'en') preferred = saved;
  } catch (_) { /* Use the browser locale when storage is unavailable. */ }
  applyLanguage(preferred);
  select.addEventListener('change', () => {
    applyLanguage(select.value);
    try { localStorage.setItem(storageKey, select.value); } catch (_) { /* Switching still works for this visit. */ }
  });
  control.hidden = false;
})();
