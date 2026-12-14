// Highlight the table-of-contents link for the section currently in view.
const links = [...document.querySelectorAll(".toc a")];
const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.remove("active"));
      byId.get(entry.target.id)?.classList.add("active");
    });
  },
  { rootMargin: "-30% 0px -60% 0px" }
);

byId.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
});
