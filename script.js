// Projects and Connect fade in the first time you scroll to them
const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("seen"); });
}, { threshold: 0.25 });

document.querySelectorAll(".intro ~ section").forEach(section => {
  section.classList.add("waiting");
  watcher.observe(section);
});

// Rows lean toward the mouse. style.css does the moving; this only says where the mouse is.
document.querySelectorAll("section div > *").forEach(row => {
  row.onmousemove = e => {
    const box = row.getBoundingClientRect();
    row.style.setProperty("--x", (e.clientX - box.left) / box.width - 0.5);
    row.style.setProperty("--y", (e.clientY - box.top) / box.height - 0.5);
  };
});
