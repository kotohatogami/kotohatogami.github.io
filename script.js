// The intro paragraphs and Projects fade in the first time you scroll to them
const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("seen"); });
}, { threshold: 0.25, rootMargin: "0px 0px -15% 0px" });

document.querySelectorAll(".about p, .intro ~ section").forEach(block => {
  block.classList.add("waiting");
  watcher.observe(block);
});

// Rows lean toward the mouse. style.css does the moving; this only says where the mouse is.
document.querySelectorAll("section div > *").forEach(row => {
  row.onmousemove = e => {
    const box = row.getBoundingClientRect();
    row.style.setProperty("--x", (e.clientX - box.left) / box.width - 0.5);
    row.style.setProperty("--y", (e.clientY - box.top) / box.height - 0.5);
  };
});

// Types each role after "Hi, I'm Kotoha, a", then deletes it and moves on
const typed = document.querySelector(".typed");
const roles = ["data scientist.", "nature lover.", "lifelong learner."];
const wait = ms => new Promise(done => setTimeout(done, ms));

async function type() {
  while (true) {
    for (const role of roles) {
      for (let i = 0; i <= role.length; i++) { typed.textContent = role.slice(0, i); await wait(80); }
      await wait(2000);
      for (let i = role.length; i >= 0; i--) { typed.textContent = role.slice(0, i); await wait(40); }
    }
  }
}
// People who turn animations off just see "data scientist."
if (typed && !matchMedia("(prefers-reduced-motion: reduce)").matches) type();
