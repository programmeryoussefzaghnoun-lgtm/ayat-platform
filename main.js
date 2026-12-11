/* ============================================================
   منصة آيات التعليمية — السكريبت الرئيسي
   ============================================================ */

document.documentElement.lang = "ar";
document.documentElement.dir = "rtl";

(function () {
  "use strict";

  // ===== القائمة الجوال =====
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");

  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
  }

  // ===== قائمة الدورات المنسدلة (جوال) =====
  var coursesToggle = document.getElementById("coursesToggle");
  if (coursesToggle) {
    coursesToggle.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width:980px)").matches) {
        e.preventDefault();
        this.parentElement.classList.toggle("open");
      }
    });
  }

  // ===== سنة الحقوق =====
  var yearEl = document.getElementById("yr");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

/* ============================================================
   زر الوضع الداكن
   ============================================================ */
(function () {
  var themeBtn = document.getElementById("themeBtn");
  if (!themeBtn) return;

  var STORAGE_KEY = "ayat-theme";
  var root = document.documentElement;

  // استرجاع التفضيل المحفوظ (احتياط — السكربت في head يطبّقه مبكراً)
  try {
    if (localStorage.getItem(STORAGE_KEY) === "dark") {
      root.setAttribute("data-theme", "dark");
      themeBtn.setAttribute("aria-pressed", "true");
    }
  } catch (e) {}

  themeBtn.addEventListener("click", function () {
    var isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) {
      root.removeAttribute("data-theme");
      try { localStorage.setItem(STORAGE_KEY, "light"); } catch (e) {}
    } else {
      root.setAttribute("data-theme", "dark");
      try { localStorage.setItem(STORAGE_KEY, "dark"); } catch (e) {}
    }
    themeBtn.setAttribute("aria-pressed", String(!isDark));
    themeBtn.setAttribute(
      "aria-label",
      !isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن"
    );
  });
})();
/* ============================================================
   إخفاء زر واتساب العائم عند ظهور التذييل
   (حتى لا يغطي حقوق النشر وروابط التذييل)
   ============================================================ */
(function () {
  var fab = document.querySelector(".wa-float");
  var footer = document.querySelector(".footer");
  if (!fab || !footer || !("IntersectionObserver" in window)) return;

  new IntersectionObserver(function (entries) {
    fab.classList.toggle("is-hidden", entries[0].isIntersecting);
  }, { rootMargin: "0px 0px -40px 0px" }).observe(footer);
})();
