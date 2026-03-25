(function () {
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    var expanded = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!expanded);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 52rem)").matches) {
        setOpen(false);
      }
    });
  });

  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();

(function () {
  var pools = {
    design: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&h=500&q=80"
    ],
    electronics: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1517077304085-6e3b4eca9c70?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&h=500&q=80"
    ],
    electrics: [
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1473341303780-cdd8c6a99cff?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1555967522-012daa59727e?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&h=500&q=80"
    ],
    refrigeration: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=1400&h=500&q=80"
    ],
    space: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7061?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1446776877081-d282a0d896e2?auto=format&fit=crop&w=1400&h=500&q=80",
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1400&h=500&q=80"
    ]
  };

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  document.querySelectorAll("img[data-zone-banner]").forEach(function (img) {
    var key = img.getAttribute("data-zone-banner");
    var list = pools[key];
    if (!list || !list.length) return;
    img.src = pick(list);
  });
})();

(function () {
  var img = document.getElementById("about-portrait-img");
  var hint = document.getElementById("about-portrait-missing");
  if (!img || !hint) return;

  function showMissing() {
    img.style.display = "none";
    hint.hidden = false;
    var cap = document.querySelector("#about-portrait .about__caption");
    if (cap) cap.style.display = "none";
  }

  img.addEventListener("error", function onErr() {
    if (img.dataset.triedJpg === "1") {
      showMissing();
      return;
    }
    img.dataset.triedJpg = "1";
    img.src = "assets/portrait.jpg";
  });

  img.addEventListener("load", function () {
    if (img.naturalWidth > 0) {
      hint.hidden = true;
      img.style.display = "";
    }
  });
})();
