document.addEventListener("DOMContentLoaded", () => {
  console.log("Maison Inspired site loaded.");
});
const track = document.querySelector('.carousel-track');
track.innerHTML += track.innerHTML; // дублируем содержимое

    let q = 1;
    function plus() {
      q++;
      document.getElementById('qty').textContent = q;
    }
    function minus() {
      if (q > 1) {
        q--;
        document.getElementById('qty').textContent = q;
      }
    }
    function buy() {
      alert('Added ' + q + ' item(s) to cart');
    }