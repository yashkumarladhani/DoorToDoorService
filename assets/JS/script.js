// Booking Popup
const bookBtn = document.querySelector(".book-btn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("popupClose");

if (bookBtn && popup && closePopup) {
  bookBtn.addEventListener("click", (e) => {
    e.preventDefault();
    popup.style.display = "flex";
  });

  closePopup.addEventListener("click", () => {
    popup.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
}
