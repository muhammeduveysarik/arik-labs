/* ==========================================================================
   ARIK LABS — Ortak JavaScript
   Görevleri:
   1. Mobil menüyü aç/kapat (klavye ve ekran okuyucu uyumlu)
   2. Kaydırınca belirme animasyonu (IntersectionObserver)
   3. Alt bilgideki yılı otomatik güncelle
   JS kapalıysa site yine tamamen çalışır; sadece animasyonlar olmaz.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  /* 1. MOBİL MENÜ -------------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    // ESC ile kapat ve odağı butona geri ver
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    // Menüden bir bağlantıya tıklanınca kapat
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    // Masaüstü genişliğine geçilirse menüyü sıfırla
    window.matchMedia("(min-width: 1000px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* 2. KAYDIRINCA BELİRME ------------------------------------------------ */
  var items = document.querySelectorAll(".reveal, .draw-in");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target); // Bir kez belirsin, tekrar etmesin
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 3. YIL ------------------------------------------------------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
