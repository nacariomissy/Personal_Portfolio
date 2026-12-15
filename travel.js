// =====================================================
// travel.js: code for the HOBBY (travel) page only
//   1. ‹ › arrow buttons
//   2. Flip a photo when it is clicked
//   3. Country filter buttons
//   4. Show the real photos (from the images/travels folder)
//   5. Click to enlarge a photo
// =====================================================
 
 
// ---------- 1. Arrow buttons ----------
 
const album = document.getElementById("album");
const leftArrow = document.getElementById("album-prev");
const rightArrow = document.getElementById("album-next");
 
// Move the row of photos 300 pixels left or right
leftArrow.addEventListener("click", function () {
  album.scrollBy({ left: -300, behavior: "smooth" });
});
 
rightArrow.addEventListener("click", function () {
  album.scrollBy({ left: 300, behavior: "smooth" });
});
 
 
// ---------- 2. Flip a photo ----------
 
const cards = document.querySelectorAll(".photo-card");
 
for (const card of cards) {
  card.addEventListener("click", function () {
    // The "flipped" class turns the card around (see travel.css)
    card.classList.toggle("flipped");
  });
}
 
 
// ---------- 3. Country filter buttons ----------
 
const filterButtons = document.querySelectorAll(".filter-btn");
const slots = document.querySelectorAll(".photo-slot");
 
for (const button of filterButtons) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;   // for example "taiwan"
 
    // Fill in only the clicked button
    for (const otherButton of filterButtons) {
      otherButton.classList.remove("active");
    }
    button.classList.add("active");
 
    // Show the photos from that country, hide the others
    for (const slot of slots) {
      if (chosen === "all" || slot.dataset.country === chosen) {
        slot.style.display = "";
      } else {
        slot.style.display = "none";
      }
    }
 
    // Go back to the start of the row
    album.scrollLeft = 0;
  });
}
 
 
// ---------- 4. Real photos ----------
 
// Each card has data-photo="images/travels/name.jpg".
// If that picture exists, it goes inside the frame.
// If it does not exist yet, the beige box with the icon stays.
for (const card of cards) {
  const picture = document.createElement("img");
  picture.alt = card.querySelector(".photo-caption").textContent;
 
  // "load" only happens if the picture file really exists
  picture.addEventListener("load", function () {
    const frame = card.querySelector(".photo-frame");
    frame.innerHTML = "";        // remove the icon
    frame.append(picture);
 
    // Now that there's a photo, show its enlarge button (see travel.css)
    card.parentElement.classList.add("has-photo");
  });
 
  picture.src = card.dataset.photo;
}
 
 
// ---------- 5. Click to enlarge ----------
 
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const closeButton = document.getElementById("lightbox-close");
const enlargeButtons = document.querySelectorAll(".enlarge-btn");
 
// Open: copy the photo and caption from the card into the viewer
for (const button of enlargeButtons) {
  button.addEventListener("click", function () {
    const slot = button.parentElement;
    const caption = slot.querySelector(".photo-caption").textContent;
 
    lightboxImg.src = slot.querySelector(".photo-card").dataset.photo;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("open");
  });
}
 
// Close: the X button, a click on the dark background, or the Esc key
function closeLightbox() {
  lightbox.classList.remove("open");
}
 
closeButton.addEventListener("click", closeLightbox);
 
lightbox.addEventListener("click", function (event) {
  // Only close if the click was on the dark background, not on the photo
  if (event.target === lightbox) {
    closeLightbox();
  }
});
 
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
});