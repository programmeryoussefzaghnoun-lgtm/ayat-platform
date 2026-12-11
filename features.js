/* ============================================================
   منصة آيات التعليمية — البحث الفعّال
   ============================================================ */

(function () {
  "use strict";

  var SEARCH_INDEX = [
    { title: "الرئيسية",                       url: "#",          keywords: "رئيسية البداية المنصة" },
    { title: "القرآن الكريم والتجويد",          url: "#courses",   keywords: "قرآن تجويد حفظ تلاوة" },
    { title: "اللغة العربية للأطفال",           url: "#courses",   keywords: "عربية أطفال حروف قراءة" },
    { title: "العربية لغير الناطقين بها",       url: "#courses",   keywords: "أجانب غير ناطقين تعلم" },
    { title: "التربية الإسلامية",              url: "#courses",   keywords: "تربية إسلامية دين أخلاق" },
    { title: "معلمونا",                        url: "#",          keywords: "معلم معلمة مدرس فريق" },
    { title: "المنهج",                         url: "#",          keywords: "منهج خطة دراسة" },
    { title: "المدونة",                        url: "#",          keywords: "مدونة مقالات أخبار" },
    { title: "تواصل معنا",                     url: "#contact",   keywords: "تواصل اتصل واتساب دعم" },
    { title: "مميزات المنصة",                  url: "#courses",   keywords: "مميزات خصائص ميزات" },
    { title: "آراء الطلاب",                    url: "#contact",   keywords: "آراء تقييم شهادات طلاب" },
    { title: "تقييم المنصة",                   url: "#contact",   keywords: "تقييم نجوم مراجعة" }
  ];

  function setupSearch(form) {
    if (!form) return;
    var input = form.querySelector('input[type="search"]');
    if (!input) return;

    form.addEventListener("submit", function (e) { e.preventDefault(); });

    var panel = document.createElement("div");
    panel.className = "ayat-search-results";
    panel.setAttribute("role", "listbox");
    panel.setAttribute("aria-label", "نتائج البحث");
    form.appendChild(panel);

    function filter(query) {
      var q = query.trim().toLowerCase();
      if (!q) return [];
      return SEARCH_INDEX.filter(function (item) {
        return (
          item.title.toLowerCase().indexOf(q) !== -1 ||
          item.keywords.toLowerCase().indexOf(q) !== -1
        );
      }).slice(0, 6);
    }

    function highlight(text, q) {
      var i = text.toLowerCase().indexOf(q.toLowerCase());
      if (i === -1) return text;
      return (
        text.slice(0, i) +
        "<mark>" + text.slice(i, i + q.length) + "</mark>" +
        text.slice(i + q.length)
      );
    }

    function render(query) {
      var results = filter(query);
      panel.innerHTML = "";

      if (!query.trim()) {
        panel.classList.remove("is-open");
        return;
      }

      if (results.length === 0) {
        panel.innerHTML = '<div class="ayat-search-empty">لا توجد نتائج مطابقة</div>';
        panel.classList.add("is-open");
        return;
      }

      results.forEach(function (item) {
        var a = document.createElement("a");
        a.href = item.url;
        a.innerHTML = highlight(item.title, query);
        a.addEventListener("click", function () {
          panel.classList.remove("is-open");
          input.value = "";
        });
        panel.appendChild(a);
      });

      panel.classList.add("is-open");
    }

    var debounceTimer;
    input.addEventListener("input", function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        render(input.value);
      }, 150);
    });

    document.addEventListener("click", function (e) {
      if (!form.contains(e.target)) {
        panel.classList.remove("is-open");
      }
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        panel.classList.remove("is-open");
        input.blur();
      }
    });
  }

  document.querySelectorAll("form.search").forEach(setupSearch);
})();
