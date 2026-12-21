// First-screen demo: the sample preview is static HTML, so showing it sends no analytics event.
// This only wires the optional "Open this sample" button to the existing sample flow
// (which then counts as a normal user sample load, exactly like #hero-sample).
(function () {
  var b = document.getElementById("demo-open");
  var hero = document.getElementById("hero-sample");
  if (b && hero) b.addEventListener("click", function () { hero.click(); });
})();
