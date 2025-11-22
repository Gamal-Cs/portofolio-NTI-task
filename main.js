// Highlight active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function onScroll() {
  const scrollPos = window.scrollY + 120;

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", onScroll);

// Project video hover play/pause
const projectVideos = document.querySelectorAll(".project-vidbox video");

projectVideos.forEach((video) => {
  const container = video.parentElement;

  container.addEventListener("mouseenter", () => {
    video.play().catch(() => {});
  });

  container.addEventListener("mouseleave", () => {
    video.pause();
  });
});
