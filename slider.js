/* ============================================================
   منصة آيات التعليمية — سلايدر آراء الطلاب (محسّن)
   ============================================================ */

(function () {
  "use strict";

  var track = document.getElementById("track");
  var dotsEl = document.getElementById("dots");

  if (!track || !dotsEl) return;

  var cards = [].slice.call(track.children);
  var timer;
  var isRTL = getComputedStyle(track).direction === "rtl";

  function perView() {
    if (!cards[0]) return 1;
    return Math.max(
      1,
      Math.round(track.clientWidth / cards[0].getBoundingClientRect().width)
    );
  }

  function pages() {
    return Math.max(1, Math.ceil(cards.length - perView() + 1));
  }

  function current() {
    var trackRect = track.getBoundingClientRect();
    var refEdge = isRTL ? trackRect.right : trackRect.left;
    var best = 0;
    var dist = Infinity;

    cards.forEach(function (card, i) {
      var cardRect = card.getBoundingClientRect();
      var cardEdge = isRTL ? cardRect.right : cardRect.left;
      var x = Math.abs(cardEdge - refEdge);
      if (x < dist) {
        dist = x;
        best = i;
      }
    });

    return best;
  }

  function go(index) {
    index = Math.max(0, Math.min(pages() - 1, index));
    var card = cards[index];
    if (!card) return;
    var target = card.offsetLeft - track.offsetLeft;
    track.scrollTo({
      left: target,
      behavior: "smooth",
    });
  }

  function buildDots() {
    dotsEl.innerHTML = "";
    for (var i = 0; i < pages(); i++) {
      var dot = document.createElement("button");
      dot.className = "dot";
      dot.setAttribute("aria-label", "الانتقال إلى الرأي " + (i + 1));
      (function (n) {
        dot.onclick = function () { go(n); };
      })(i);
      dotsEl.appendChild(dot);
    }
    update();
  }

  function update() {
    var c = Math.min(current(), pages() - 1);
    [].forEach.call(dotsEl.children, function (dot, i) {
      dot.classList.toggle("on", i === c);
    });
  }

  var nextBtn = document.getElementById("next");
  var prevBtn = document.getElementById("prev");

  if (nextBtn) nextBtn.onclick = function () { go(current() + 1); };
  if (prevBtn) prevBtn.onclick = function () { go(current() - 1); };

  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current() + 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(current() - 1); }
  });

  track.addEventListener("scroll", function () {
    clearTimeout(timer);
    timer = setTimeout(update, 80);
  });

  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(buildDots, 150);
  });

  buildDots();
})();
