'use strict';

/* ---------- ハンバーガーメニュー ---------- */
const toggle = document.querySelector('.header__toggle');
const nav = document.querySelector('.nav');
const subItems = document.querySelectorAll('.nav__item--sub');

const setNav = (open) => {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};

/* ---------- 「ホーム」「店舗情報」のサブメニュー ---------- */
// 渡した項目だけを開き、ほかは閉じる（何も渡さなければすべて閉じる）
const openSub = (target = null) => {
  subItems.forEach((item) => {
    const open = item === target;
    item.classList.toggle('is-open', open);
    item.querySelector('.nav__link').setAttribute('aria-expanded', String(open));
  });
};

/* ---------- 追従する丸アイコン ---------- */
const follow = document.querySelector('.follow');
const followButton = follow.querySelector('.follow__button');
const followLabel = follow.querySelector('.follow__label');

const setFollow = (open) => {
  follow.classList.toggle('is-open', open);
  followButton.setAttribute('aria-expanded', String(open));
  followLabel.textContent = open ? '閉じる' : 'メニュー';
};

// ヘッダーが画面から出たら表示し、戻ったら隠す
new IntersectionObserver(([entry]) => {
  follow.classList.toggle('is-visible', !entry.isIntersecting);
  if (entry.isIntersecting) setFollow(false);
}).observe(document.querySelector('.header'));

followButton.addEventListener('click', () => setFollow(!follow.classList.contains('is-open')));
follow.addEventListener('click', (event) => {
  if (event.target.closest('a')) setFollow(false);
});

toggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
subItems.forEach((item) => {
  item.querySelector('.nav__link').addEventListener('click', () => {
    openSub(item.classList.contains('is-open') ? null : item);
  });
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setNav(false);
    openSub();
  }
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav__item--sub')) openSub();
  if (!follow.contains(event.target)) setFollow(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  setFollow(false);
  openSub();
  setNav(false);
});

// 1分間操作がなかったとき（idle_time.js）
document.addEventListener('idle:reset', () => {
  setFollow(false);
  openSub();
  setNav(false);
});

// 画面を広げてPC表示に戻ったら、開いたままのメニューを閉じる
window.matchMedia('(min-width: 900px)').addEventListener('change', () => setNav(false));

/* ---------- スライダー（Splide） ---------- */
// 三角形の矢印（40×40の座標系。左向きはSplide側で反転される）
const common = {
  arrowPath: 'M8 2 L34 20 L8 38 Z',
  pagination: false,
  i18n: {
    prev: '前へ',
    next: '次へ',
    first: '最初へ',
    last: '最後へ',
    slideX: '%s枚目へ',
    carousel: 'スライダー',
    slide: 'スライド',
    select: '表示するスライドを選択',
    slideLabel: '%s / %s',
  },
};

new Splide('.js-cuisine', {
  ...common,
  type: 'loop',
  focus: 'center',
  fixedWidth: 384,
  clones: 5,
  updateOnMove: true,
  autoplay: true, // 自動で横に送る（マウスを乗せている間は止まる）
  interval: 2500,
  speed: 900,
  pauseOnHover: true,
  pauseOnFocus: true,
  breakpoints: {
    767: { fixedWidth: 240 },
  },
}).mount();

new Splide('.js-daily', {
  ...common,
  type: 'fade',
  rewind: true,
}).mount();
