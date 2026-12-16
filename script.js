// =====================================================
// script.js: shared code, loaded on every page
//   1. Skill bars fill up when you scroll to them (Resume page)
//   1b. Jobs slide in and language dots fill up (Resume page)
//   2. Typing effect in the title (Home page)
//   3. Notebook menu and Previous/Next (JS Cheat Sheet page)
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
 
 
// ---------- 1b. Jobs and language dots (Resume page) ----------
 
// A small helper: run "whatToDo" once, when "element" scrolls into view.
// It uses the same IntersectionObserver idea as the skill bars above.
function whenVisible(element, whatToDo) {
  const watcher = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      whatToDo();
      watcher.disconnect();   // only once
    }
  }, { threshold: 0.3 });   // 0.3 = when 30% of it is visible
 
  watcher.observe(element);
}
 
// Jobs slide in one by one
const timeline = document.querySelector(".timeline");
 
if (timeline) {
  whenVisible(timeline, function () {
    const jobs = timeline.querySelectorAll(".job");
 
    for (let i = 0; i < jobs.length; i++) {
      // Wait a bit longer for each job: 0ms, 300ms, 600ms...
      setTimeout(function () {
        jobs[i].classList.add("show");
      }, i * 300);
    }
  });
}
 
// Language dots fill one by one
const langList = document.querySelector(".lang-list");
 
if (langList) {
  whenVisible(langList, function () {
    const languages = langList.querySelectorAll("li");
 
    for (const language of languages) {
      // Only the dots marked "on" in the HTML get filled
      const filledDots = language.querySelectorAll(".dot.on");
 
      for (let i = 0; i < filledDots.length; i++) {
        setTimeout(function () {
          filledDots[i].classList.add("lit");
        }, i * 200);
      }
    }
  });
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
 
 
// ---------- 3. Notebook (JS Cheat Sheet page) ----------
 
const menuLinks = document.querySelectorAll(".nb-link");
const notebookPages = document.querySelectorAll(".nb-page");
 
if (notebookPages.length > 0) {
  const prevButton = document.getElementById("nb-prev");
  const nextButton = document.getElementById("nb-next");
  const counter = document.getElementById("nb-count");
  let current = 0;   // number of the open topic (the first one is 0)
 
  // Show topic number "index" and hide all the others
  function showTopic(index) {
    current = index;
 
    for (let i = 0; i < notebookPages.length; i++) {
      // toggle(name, true) adds the class, toggle(name, false) removes it
      notebookPages[i].classList.toggle("active", i === current);
      menuLinks[i].classList.toggle("active", i === current);
    }
 
    counter.textContent = "Topic " + (current + 1) + " of " + notebookPages.length;
 
    // No "Previous" on the first topic, no "Next" on the last one
    prevButton.disabled = (current === 0);
    nextButton.disabled = (current === notebookPages.length - 1);
  }
 
  // Clicking a menu button opens its topic
  for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
      showTopic(i);
    });
  }
 
  prevButton.addEventListener("click", function () {
    showTopic(current - 1);
  });
 
  nextButton.addEventListener("click", function () {
    showTopic(current + 1);
  });
 
  showTopic(0);   // start on the first topic
}