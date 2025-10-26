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