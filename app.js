(() => {
  "use strict";

  // Subtle header border on scroll
  const nav = document.getElementById("nav");
  const syncNav = () => nav?.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", syncNav, { passive: true });
  syncNav();

  // Mobile menu
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Gentle scroll reveal
  const rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && rv.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    rv.forEach((el) => io.observe(el));
  } else {
    rv.forEach((el) => el.classList.add("in"));
  }

  // Interactive Focus Tasks checklist
  document.querySelectorAll(".lt-row").forEach((row) => {
    row.addEventListener("click", () => {
      const done = row.classList.toggle("done");
      row.setAttribute("aria-pressed", String(done));
      const check = row.querySelector(".lt-check");
      if (check) check.innerHTML = done ? "&#10003;" : "";
    });
  });

  // Complete 38-second Journey Film controls
  const video = document.getElementById("film-video");
  const playBtn = document.getElementById("film-toggle");
  const scrub = document.getElementById("film-scrub");
  const fill = document.getElementById("film-fill");
  const timeEl = document.getElementById("film-time");
  const chaps = Array.from(document.querySelectorAll(".chap"));

  const fmt = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };

  if (video) {
    const DEFAULT_DUR = 38;
    const chapStarts = [0, 4, 9, 13, 18, 24, 29];

    const syncPlay = () => {
      const playing = !video.paused && !video.ended;
      if (playBtn) playBtn.textContent = playing ? "Pause" : "Play";
    };

    const toggle = () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    playBtn?.addEventListener("click", toggle);
    video.addEventListener("click", toggle);
    video.addEventListener("play", syncPlay);
    video.addEventListener("pause", syncPlay);
    video.addEventListener("ended", syncPlay);
    syncPlay();

    const markChapter = (t) => {
      let cur = 0;
      for (let i = 0; i < chapStarts.length; i++) {
        if (t >= chapStarts[i] - 0.1) cur = i;
      }
      chaps.forEach((c, i) => c.classList.toggle("active", i === cur));
    };

    const seek = (sec, autoPlay = false) => {
      const dur = Number.isFinite(video.duration) ? video.duration : DEFAULT_DUR;
      const target = Math.max(0, Math.min(dur - 0.05, sec));
      if (fill) fill.style.width = `${(target / dur) * 100}%`;
      if (timeEl) timeEl.textContent = `${fmt(target)} / ${fmt(dur)}`;
      if (scrub) scrub.setAttribute("aria-valuenow", String(Math.round(target)));
      markChapter(target);

      const apply = () => {
        video.currentTime = target;
        if (autoPlay) video.play().catch(() => {});
      };
      if (video.readyState >= 1) {
        apply();
      } else {
        video.addEventListener("loadedmetadata", apply, { once: true });
        video.load();
      }
    };

    video.addEventListener("timeupdate", () => {
      const dur = Number.isFinite(video.duration) ? video.duration : DEFAULT_DUR;
      if (fill) fill.style.width = `${Math.min(100, (video.currentTime / dur) * 100)}%`;
      if (timeEl) timeEl.textContent = `${fmt(video.currentTime)} / ${fmt(dur)}`;
      if (scrub) scrub.setAttribute("aria-valuenow", String(Math.round(video.currentTime)));
      markChapter(video.currentTime);
    });

    scrub?.addEventListener("click", (e) => {
      const r = scrub.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      seek(ratio * (Number.isFinite(video.duration) ? video.duration : DEFAULT_DUR));
    });

    chaps.forEach((c) =>
      c.addEventListener("click", () => seek(Number(c.dataset.start || 0), true))
    );
  }
})();
