// Mark that JavaScript is running, so the hidden start state of the animation applies.
// (Without JavaScript, the page simply shows everything normally.)
document.documentElement.classList.add("js");

(function () {
  var root = document.documentElement;

  function play() {
    root.classList.remove("play");
    void root.offsetWidth; // restart the animation
    root.classList.add("play");
  }

  // Start once the page and fonts are ready, so the name does not jump.
  function start() {
    if (document.fonts && document.fonts.ready) {
      // Do not wait forever if the font is slow
      Promise.race([
        document.fonts.ready,
        new Promise(function (resolve) { setTimeout(resolve, 1500); })
      ]).then(play);
    } else {
      play();
    }
  }

  if (document.readyState === "complete") {
    start();
  } else {
    window.addEventListener("load", start);
  }

  // Safety: if something goes wrong, make sure the content still appears.
  setTimeout(function () {
    if (!root.classList.contains("play")) { play(); }
  }, 3000);

  // Tap or click on the name to watch the animation again.
  document.addEventListener("DOMContentLoaded", function () {
    var brand = document.getElementById("brand");
    if (!brand) { return; }
    brand.style.cursor = "pointer";
    brand.addEventListener("click", play);
  });
})();
