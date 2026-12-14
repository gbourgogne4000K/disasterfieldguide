/* Carrousel des couvertures (page d'accueil).
   Fait défiler les images .cover-carousel img par un fondu, toutes les 2,5 s.
   Compatible avec l'instant-navigation de Material : on ré-initialise à chaque
   changement de page via document$ si disponible, sinon au chargement. */
(function () {
  function startCarousel() {
    var box = document.querySelector(".cover-carousel");
    if (!box || box.dataset.started === "1") return;
    var imgs = box.querySelectorAll("img");
    if (imgs.length < 2) return;
    box.dataset.started = "1";
    var i = 0;
    setInterval(function () {
      imgs[i].classList.remove("is-active");
      i = (i + 1) % imgs.length;
      imgs[i].classList.add("is-active");
    }, 2500);
  }

  // Material for MkDocs expose document$ (RxJS) pour l'instant loading.
  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(function () {
      // reset du flag car le DOM est remplacé à chaque navigation
      var box = document.querySelector(".cover-carousel");
      if (box) box.dataset.started = "";
      startCarousel();
    });
  } else {
    document.addEventListener("DOMContentLoaded", startCarousel);
  }
})();
