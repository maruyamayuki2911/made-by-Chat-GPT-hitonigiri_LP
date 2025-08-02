document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger-btn');
  const nav = document.getElementById('main-nav');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
  });

  // メニュークリックで自動的に閉じる（必要なら）
  nav.querySelectorAll('li').forEach(function (item) {
    item.addEventListener('click', function () {
      if (window.innerWidth < 900) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
      }
    });
  });
});