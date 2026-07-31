// ===============================
// LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");
const loginPage = document.getElementById("loginPage");
const homePage = document.getElementById("homePage");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();

  const password = document.getElementById("password").value.trim();

  // LOGIN DETAILS

  if (username === "Saru" && password === "Duke200") {
    loginPage.style.display = "none";

    homePage.classList.add("show-home");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } else {
    alert("Invalid username or password");
  }
});

// ===============================
// WISH SYSTEM
// ===============================

const templateCards = document.querySelectorAll(".template-card");

const wishDisplay = document.getElementById("wishDisplay");

const wishImage = document.getElementById("wishImage");

const wishTitle = document.getElementById("wishTitle");

const wishText = document.getElementById("wishText");

const wishEmoji = document.getElementById("wishEmoji");

const closeWish = document.getElementById("closeWish");

const closeWishBottom = document.getElementById("closeWishBottom");

// ===============================
// READ MY WISH
// ===============================

templateCards.forEach(function (card) {
  const button = card.querySelector(".wish-btn");

  button.addEventListener("click", function (event) {
    event.preventDefault();

    event.stopPropagation();

    // Get information from card

    const image = card.getAttribute("data-image");

    const title = card.getAttribute("data-title");

    const emoji = card.getAttribute("data-emoji");

    const wish = card.getAttribute("data-wish");

    // Set image

    wishImage.src = image;

    // Set text

    wishTitle.textContent = title;

    wishEmoji.textContent = emoji;

    wishText.textContent = wish;

    // Show wish section

    wishDisplay.classList.add("show-wish");

    // Scroll to wish

    setTimeout(function () {
      wishDisplay.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  });
});

// ===============================
// CLOSE WISH
// ===============================

function closeWishBox() {
  wishDisplay.classList.remove("show-wish");
}

closeWish.addEventListener("click", closeWishBox);

closeWishBottom.addEventListener("click", closeWishBox);

// ===============================
// OPEN HEART
// ===============================

const heartButton = document.getElementById("heartButton");

const hiddenMessage = document.getElementById("hiddenMessage");

heartButton.addEventListener("click", function () {
  hiddenMessage.classList.toggle("show-message");

  heartButton.classList.toggle("active");

  if (hiddenMessage.classList.contains("show-message")) {
    heartButton.textContent = "✓ Heart Opened";
  } else {
    heartButton.textContent = "Open My Heart ❤️";
  }
});
