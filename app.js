(() => {
  "use strict";

  // Sticky header border on scroll
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Mobile navigation drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal on scroll (respects reduced motion via CSS)
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Walkthrough Video Player Controls + Chapters
  const video = document.getElementById("walkthrough-video");
  const overlayPlay = document.getElementById("video-overlay-play");
  const playToggle = document.getElementById("vc-play");
  const muteToggle = document.getElementById("vc-mute");
  const progressBar = document.getElementById("vc-progress");
  const progressFill = document.getElementById("vc-fill");
  const timeReadout = document.getElementById("vc-time");
  const chapterBtns = Array.from(document.querySelectorAll(".chapter-btn"));

  const formatTime = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  if (video) {
    const syncPlayState = () => {
      const playing = !video.paused && !video.ended;
      if (playToggle) {
        playToggle.textContent = playing ? "Pause" : "Play";
        playToggle.setAttribute("aria-label", playing ? "Pause walkthrough video" : "Play walkthrough video");
      }
      if (overlayPlay) {
        overlayPlay.classList.toggle("hidden", playing);
      }
    };

    const togglePlay = () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    overlayPlay?.addEventListener("click", togglePlay);
    playToggle?.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
    video.addEventListener("play", syncPlayState);
    video.addEventListener("pause", syncPlayState);
    video.addEventListener("ended", syncPlayState);

    muteToggle?.addEventListener("click", () => {
      video.muted = !video.muted;
      muteToggle.textContent = video.muted ? "Muted" : "Sound";
    });

    const highlightChapter = (activeIdx) => {
      chapterBtns.forEach((btn, idx) => {
        btn.classList.toggle("active", idx === activeIdx);
      });
    };

    const seekTo = (targetSec, autoPlay = false) => {
      const clamped = Math.max(0, Number(targetSec) || 0);
      const dur = video.duration || 30;
      const pct = Math.min(100, (clamped / dur) * 100);
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (timeReadout) {
        timeReadout.textContent = `${formatTime(clamped)} / ${formatTime(dur)}`;
      }
      highlightChapter(Math.min(5, Math.floor(clamped / 5)));

      const applySeek = () => {
        const maxT = Number.isFinite(video.duration) ? video.duration : 30;
        video.currentTime = Math.min(clamped, Math.max(0, maxT - 0.05));
        if (autoPlay) {
          video.play().catch(() => {});
        }
      };

      if (video.readyState >= 1) {
        applySeek();
      } else {
        video.addEventListener("loadedmetadata", applySeek, { once: true });
        video.load();
      }
    };

    video.addEventListener("timeupdate", () => {
      const dur = video.duration || 30;
      const pct = Math.min(100, (video.currentTime / dur) * 100);
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (timeReadout) {
        timeReadout.textContent = `${formatTime(video.currentTime)} / ${formatTime(dur)}`;
      }
      highlightChapter(Math.min(5, Math.floor(video.currentTime / 5)));
    });

    progressBar?.addEventListener("click", (e) => {
      const rect = progressBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      seekTo(ratio * (video.duration || 30));
    });

    chapterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        seekTo(Number(btn.dataset.start || 0), true);
      });
    });
  }

  // Interactive App Walkthrough Simulator (real screenshots)
  const simSteps = Array.from(document.querySelectorAll(".sim-step"));
  const simImg = document.getElementById("sim-phone-img");
  const simCaption = document.getElementById("sim-caption");

  simSteps.forEach((step) => {
    step.addEventListener("click", () => {
      simSteps.forEach((s) => {
        s.classList.remove("active");
        s.setAttribute("aria-selected", "false");
      });
      step.classList.add("active");
      step.setAttribute("aria-selected", "true");

      if (simImg && step.dataset.src) {
        simImg.style.opacity = "0.25";
        const nextSrc = step.dataset.src;
        const nextAlt = step.dataset.alt || "Feedlock app preview";
        window.setTimeout(() => {
          simImg.src = nextSrc;
          simImg.alt = nextAlt;
          simImg.style.opacity = "1";
        }, 120);
      }
      if (simCaption && step.dataset.caption) {
        simCaption.textContent = step.dataset.caption;
      }
    });
  });
})();
