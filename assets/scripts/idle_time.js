'use strict';

/* 1分間なにも操作がなければ、自動でページの先頭に戻る */
(() => {
  const IDLE_MS = 60 * 1000;
  let timer;

  const backToTop = () => {
    document.dispatchEvent(new CustomEvent('idle:reset')); // 開いたメニューを閉じる（main.js）
    if (window.scrollY > 0) window.scrollTo({ top: 0 });
  };

  const restart = () => {
    clearTimeout(timer);
    timer = setTimeout(backToTop, IDLE_MS);
  };

  ['pointermove', 'pointerdown', 'keydown', 'wheel', 'scroll', 'touchstart', 'touchmove'].forEach((type) => {
    window.addEventListener(type, restart, { passive: true });
  });

  restart();
})();
