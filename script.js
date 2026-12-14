/* HAZY portfolio interactions: loader, navigation, cursor, reveals and typewriter */
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".loader");
  window.addEventListener("load", () =>
    setTimeout(() => loader.classList.add("done"), 650),
  );

  const nav = document.querySelector(".nav-wrap"),
    toggle = document.querySelector(".menu-toggle"),
    links = [...document.querySelectorAll(".nav-links a")],
    menu = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.forEach((link) =>
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }),
  );
  const sections = [...document.querySelectorAll("main section[id]")];
  const progress = document.querySelector(".scroll-progress span"),
    backToTop = document.querySelector(".back-to-top");
  const updateNav = () => {
    nav.classList.toggle("scrolled", scrollY > 12);
    let current = "home";
    sections.forEach((s) => {
      if (scrollY >= s.offsetTop - 180) current = s.id;
    });
    links.forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`),
    );
    const total = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${total ? (scrollY / total) * 100 : 0}%`;
    backToTop.classList.toggle("show", scrollY > 500);
  };
  addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.13 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  const levels = document.querySelector(".skill-levels");
  if (levels) {
    levels.querySelectorAll(".level").forEach((level) => level.style.setProperty("--level-width", `${level.dataset.level}%`));
    const levelsObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("animate"); levelsObserver.unobserve(entry.target); } }), { threshold: 0.16 });
    levelsObserver.observe(levels);
  }
  const counters = document.querySelectorAll("[data-count]");
  const counterObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target,
          end = +el.dataset.count,
          start = performance.now();
        const tick = (now) => {
          const n = Math.min(end, Math.round(((now - start) / 900) * end));
          el.textContent = n + (end === 100 ? "%" : "+");
          if (n < end) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      }),
    { threshold: 0.7 },
  );
  counters.forEach((c) => counterObserver.observe(c));

  const roles = [
    "AI-Assisted Developer",
    "Prompt Engineer",
    "Frontend Developer",
    "Roblox Scripter",
    "Digital Creator",
    "Problem Solver",
  ];
  let i = 0,
    j = 0,
    deleting = false;
  const typeEl = document.querySelector(".typing");
  function type() {
    const word = roles[i];
    typeEl.textContent = word.slice(0, j);
    if (!deleting && j < word.length) {
      j++;
      setTimeout(type, 70);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1700);
    } else if (j > 0) {
      j--;
      setTimeout(type, 38);
    } else {
      deleting = false;
      i = (i + 1) % roles.length;
      setTimeout(type, 300);
    }
  }
  type();
  const dot = document.querySelector(".cursor-dot"),
    ring = document.querySelector(".cursor-ring"),
    light = document.querySelector(".mouse-light");
  let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;
  if (matchMedia("(pointer:fine)").matches) {
    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
      light.style.left = mx + "px";
      light.style.top = my + "px";
    });
    (function trail() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(trail);
    })();
  }
  // Project filters and PDF version tabs
  // Filter chips
  const chips = document.querySelectorAll(".filter-row button");
  chips.forEach(b => b.addEventListener("click", () => {
    chips.forEach(c => c.classList.toggle("on", c === b));
    document.querySelectorAll(".featured-card").forEach(card =>
      card.classList.toggle("hide", b.dataset.filter !== "all" && card.dataset.cat !== b.dataset.filter));
  }));

  // PDF version tabs
  const versions = {
    1: { url: "https://pdf-by-singh4.netlify.app/", img: "pdf-v1.png", repo: "https://github.com/Singha1615/pdf-by-singha",
         desc: "The first version: a focused tool for converting between PDF and common file formats with a simple workflow." },
    2: { url: "https://pdf-by-singha-v2.netlify.app/", img: "pdf-v2.png", repo: null,
         desc: "Version 2 brings a refreshed UI and a language selector for users from Thailand, Cambodia and English speakers." },
    3: { url: "https://pdf-by-singha-v3.netlify.app/", img: "pdf-v3.png", repo: "https://github.com/Singha1615/PDF-By-Singha-V3",
         desc: "Version 3 adds a PDF preview before converting and a completely new interface design." }
  };
  const card = document.getElementById("pdf-card");
  const setV = v => {
    const d = versions[v];
    card.querySelector(".pdf-img").src = "assets/images/projects/" + d.img;
    card.querySelector(".pdf-link").href = d.url;
    const gh = card.querySelector(".pdf-gh");
    gh.hidden = !d.repo; // V2 has no repo
    if (d.repo) gh.href = d.repo;
    card.querySelector(".pdf-url").textContent = d.url.replace(/^https:\/\/|\/$/g, "");
    card.querySelector(".pdf-desc").textContent = d.desc;
    card.querySelectorAll(".version-tabs button").forEach(b => b.classList.toggle("on", b.dataset.v == v));
  };
  card.querySelectorAll(".version-tabs button").forEach(b => b.addEventListener("click", () => setV(b.dataset.v)));
  setV(3);
  document.getElementById("year").textContent = new Date().getFullYear();
  // Games: "Show more games" toggle
  const moreBtn = document.querySelector(".games-more");
  if (moreBtn) {
    const grid = document.querySelector(".games-grid");
    moreBtn.addEventListener("click", () => {
      const open = grid.classList.toggle("show-all");
      moreBtn.textContent = open ? moreBtn.dataset.less : moreBtn.dataset.more;
      moreBtn.setAttribute("aria-expanded", String(open));
    });
  }
  // Discord card: copy the username and confirm with "Copied!"
  const discord = document.querySelector(".discord-copy");
  if (discord) {
    const label = discord.querySelector("small");
    const copy = async () => {
      const text = discord.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const t = document.createElement("textarea");
        t.value = text;
        document.body.appendChild(t);
        t.select();
        document.execCommand("copy");
        t.remove();
      }
      label.textContent = "Copied!";
      discord.classList.add("copied");
      clearTimeout(discord._t);
      discord._t = setTimeout(() => {
        label.textContent = text;
        discord.classList.remove("copied");
      }, 1600);
    };
    discord.addEventListener("click", copy);
    discord.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        copy();
      }
    });
  }
});
