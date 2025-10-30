document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll(".add-to-cart");
  
    buttons.forEach(button => {
      button.addEventListener("click", function() {
        const productName = this.getAttribute("data-name");
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(productName);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("تمت إضافة المنتج إلى سلتك! 🛍");
      });
    });
  });