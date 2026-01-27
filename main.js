const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

function closeMenu() {
  hamburger.classList.remove("active");
  mobileMenu.classList.remove("active");
}

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

/* Close menu when clicking menu links or hero button */
document.querySelectorAll(".mobile-menu a, .close-menu").forEach(el => {
  el.addEventListener("click", closeMenu);
});



const imageMap = {
  img1a: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?auto=format&fit=crop&w=800&q=80",
  img1b: "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=800&q=80",

  img2a: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
  img2b: "https://images.unsplash.com/photo-1647166545674-ce28ce93bdca?auto=format&fit=crop&w=800&q=80",

  img3a: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
  img3b: "https://images.unsplash.com/photo-1661961112951-f2bfd1a8a3c4?auto=format&fit=crop&w=800&q=80",

  img4a: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=80",
  img4b: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",

  img5a: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  img5b: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=800&q=80",

  img6a: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  img6b: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
};

const items = document.querySelectorAll(".acc-item");
const image = document.getElementById("aiImage");

let imgToggle = false;

function updateImage(keys) {
  image.classList.remove("show");
  setTimeout(() => {
    image.src = imageMap[keys[imgToggle ? 1 : 0]];
    image.classList.add("show");
    imgToggle = !imgToggle;
  }, 200);
}

items.forEach(item => {
  item.addEventListener("click", () => {
    items.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    const keys = item.dataset.images.split(",");
    updateImage(keys);
  });
});

/* Load first image */
updateImage(["img1a", "img1b"]);




const counters = document.querySelectorAll(".counter");
let started = false;

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;

        counters.forEach(counter => {
          const target = +counter.dataset.target;
          let current = 0;
          const step = target / 40;

          const update = () => {
            current += step;
            if (current < target) {
              counter.textContent = Math.ceil(current) + "+";
              requestAnimationFrame(update);
            } else {
              counter.textContent = target + "+";
            }
          };

          update();
        });
      }
    });
  },
  { threshold: 0.4 }
);

observer.observe(document.querySelector(".coe-stats"));

