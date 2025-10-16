console.log;
// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Select all needed elements
  const plusButtons = document.querySelectorAll(".fa-plus-circle");
  const minusButtons = document.querySelectorAll(".fa-minus-circle");
  const deleteButtons = document.querySelectorAll(".fa-trash-alt");
  const heartButtons = document.querySelectorAll(".fa-heart");
  const totalElement = document.querySelector(".total");

  // ------------------------------
  // Function: Update total price
  // ------------------------------
  function updateTotal() {
    const cards = document.querySelectorAll(".card");
    let total = 0;

    cards.forEach((card) => {
      const priceText = card.querySelector(".unit-price").textContent;
      const unitPrice = parseFloat(priceText.replace("$", "").trim());
      const quantity = parseInt(card.querySelector(".quantity").textContent);
      total += unitPrice * quantity;
    });
  }

  // ------------------------------
  // PLUS BUTTON → Increase quantity
  // ------------------------------
  plusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantitySpan = btn.parentElement.querySelector(".quantity");
      let quantity = parseInt(quantitySpan.textContent);
      quantity++;
      quantitySpan.textContent = quantity;
      updateTotal();
    });
  });

  // ------------------------------
  // MINUS BUTTON → Decrease quantity
  // ------------------------------
  minusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantitySpan = btn.parentElement.querySelector(".quantity");
      let quantity = parseInt(quantitySpan.textContent);
      if (quantity > 0) {
        quantity--;
        quantitySpan.textContent = quantity;
        updateTotal();
      }
    });
  });

  // ------------------------------
  // TRASH BUTTON → Remove product card
  // ------------------------------
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cardBody = btn.closest(".card-body");
      cardBody.remove();
      updateTotal();
    });
  });

  // ------------------------------
  // HEART BUTTON → Toggle favorite color
  // ------------------------------
  heartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("liked");
      if (btn.classList.contains("liked")) {
        btn.style.color = "red";
      } else {
        btn.style.color = "black";
      }
    });
  });
});
