/ =====================================================
// script.js: shared code, loaded on every page
//   1. Skill bars fill up when you scroll to them (Resume page)
//   2. Typing effect in the title (Home page)
//
// Each part first checks that its elements are on the page,
// so it doesn't cause errors on the other pages.
// =====================================================
 
 
// ---------- 1. Skill bars ----------
 
const bars = document.querySelectorAll(".skills");
 
if (bars.length > 0) {
  // An "observer" watches the bars and tells us when they come into view
  const barWatcher = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const bar = entry.target;
 
        // The bar's own text ("85%") is also how wide it should be
        bar.style.width = bar.textContent;
 
        // Fill it only once, then stop watching this bar
        barWatcher.unobserve(bar);
      }
    }
  }, { threshold: 0.5 });   // 0.5 = when half of the bar is visible
 
  for (const bar of bars) {
    barWatcher.observe(bar);
  }
}
 
 
// ---------- 2. Typing effect ----------
 
const typingText = document.getElementById("typing");
 
if (typingText) {
  const words = ["Student", "Engineer", "Traveller"];   // words to type, in order
  let wordIndex = 0;      // which word we're on
  let letterCount = 0;    // how many letters are showing
  let deleting = false;   // are we typing or erasing?
 
  function typeLoop() {
    const word = words[wordIndex];
 
    // Show the first "letterCount" letters of the word
    typingText.textContent = word.slice(0, letterCount);
 
    if (!deleting && letterCount < word.length) {
      // Typing: add one letter
      letterCount++;
      setTimeout(typeLoop, 120);
    } else if (!deleting) {
      // Whole word typed: wait, then start erasing
      deleting = true;
      setTimeout(typeLoop, 1500);
    } else if (letterCount > 0) {
      // Erasing: remove one letter
      letterCount--;
      setTimeout(typeLoop, 60);
    } else {
      // Word erased: move to the next word (back to the first after the last)
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeLoop, 400);
    }
  }
 
  typeLoop();
}