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
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    drawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");
      })
    );
  }

  // Gentle scroll reveal (only hides elements when html.js is active)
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
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    rv.forEach((el) => io.observe(el));
  } else {
    rv.forEach((el) => el.classList.add("in"));
  }

  // Interactive Focus Tasks checklist (safe textContent instead of innerHTML)
  document.querySelectorAll(".lt-row").forEach((row) => {
    row.addEventListener("click", () => {
      const done = row.classList.toggle("done");
      row.setAttribute("aria-pressed", String(done));
      const check = row.querySelector(".lt-check");
      if (check) check.textContent = done ? "✓" : "";
    });
  });

  // One-shot continuous Journey Film controls (voiceover + captions + keyboard scrub)
  const video = document.getElementById("film-video");
  const playBtn = document.getElementById("film-toggle");
  const soundBtn = document.getElementById("film-sound");
  const soundFab = document.getElementById("sound-fab");
  const ccBtn = document.getElementById("film-cc");
  const scrub = document.getElementById("film-scrub");
  const fill = document.getElementById("film-fill");
  const timeEl = document.getElementById("film-time");
  const chaps = Array.from(document.querySelectorAll(".chap"));

  const fmt = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };

  if (video) {
    const fallbackDur = Number(video.dataset.duration || 65);
    const chapStarts = chaps.map((c) => Number(c.dataset.start || 0));

    const getDur = () => (Number.isFinite(video.duration) && video.duration > 0 ? video.duration : fallbackDur);

    const syncPlay = () => {
      const playing = !video.paused && !video.ended;
      if (playBtn) {
        playBtn.textContent = playing ? "Pause" : "Play";
        playBtn.setAttribute("aria-label", playing ? "Pause film" : "Play film");
      }
    };

    const syncSound = () => {
      const muted = video.muted || video.volume === 0;
      if (soundBtn) {
        soundBtn.textContent = muted ? "Unmute" : "Sound on";
        soundBtn.classList.toggle("active", !muted);
        soundBtn.setAttribute("aria-pressed", String(!muted));
        soundBtn.setAttribute("aria-label", muted ? "Unmute voiceover" : "Mute voiceover");
      }
      if (soundFab) {
        soundFab.classList.toggle("hidden", !muted);
      }
    };

    const getTrack = () => (video.textTracks && video.textTracks.length ? video.textTracks[0] : null);

    const syncCC = () => {
      const tr = getTrack();
      const on = tr ? tr.mode === "showing" : false;
      if (ccBtn) {
        ccBtn.classList.toggle("active", on);
        ccBtn.setAttribute("aria-pressed", String(on));
      }
    };

    const togglePlay = () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const toggleSound = (restartIfMuted = false) => {
      const wasMuted = video.muted || video.volume === 0;
      if (wasMuted) {
        video.muted = false;
        video.volume = 1;
        if (restartIfMuted && video.currentTime > 1.5) {
          video.currentTime = 0;
        }
        video.play().catch(() => {});
      } else {
        video.muted = true;
      }
      syncSound();
    };

    playBtn?.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
    soundBtn?.addEventListener("click", () => toggleSound(false));
    soundFab?.addEventListener("click", () => toggleSound(true));

    ccBtn?.addEventListener("click", () => {
      const tr = getTrack();
      if (!tr) return;
      tr.mode = tr.mode === "showing" ? "disabled" : "showing";
      syncCC();
    });

    video.addEventListener("play", syncPlay);
    video.addEventListener("pause", syncPlay);
    video.addEventListener("ended", syncPlay);
    video.addEventListener("volumechange", syncSound);
    video.addEventListener("loadedmetadata", () => {
      const dur = getDur();
      if (scrub) scrub.setAttribute("aria-valuemax", String(Math.round(dur)));
      if (timeEl) timeEl.textContent = `${fmt(video.currentTime)} / ${fmt(dur)}`;
      syncCC();
    });
    syncPlay();
    syncSound();
    syncCC();

    const markChapter = (t) => {
      let cur = 0;
      for (let i = 0; i < chapStarts.length; i++) {
        if (t >= chapStarts[i] - 0.15) cur = i;
      }
      chaps.forEach((c, i) => {
        c.classList.toggle("active", i === cur);
        c.setAttribute("aria-current", i === cur ? "true" : "false");
      });
    };

    const updateProgress = (t) => {
      const dur = getDur();
      if (fill) fill.style.width = `${Math.min(100, (t / dur) * 100)}%`;
      if (timeEl) timeEl.textContent = `${fmt(t)} / ${fmt(dur)}`;
      if (scrub) {
        scrub.setAttribute("aria-valuenow", String(Math.round(t)));
        scrub.setAttribute("aria-valuetext", `${fmt(t)} of ${fmt(dur)}`);
      }
      markChapter(t);
    };

    const seek = (sec, autoPlay = false) => {
      const dur = getDur();
      const target = Math.max(0, Math.min(dur - 0.05, sec));
      updateProgress(target);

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

    video.addEventListener("timeupdate", () => updateProgress(video.currentTime));

    scrub?.addEventListener("click", (e) => {
      const r = scrub.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      seek(ratio * getDur());
    });

    // Keyboard accessibility for scrubber slider (WCAG 2.2)
    scrub?.addEventListener("keydown", (e) => {
      const dur = getDur();
      if (e.key === "ArrowRight") {
        e.preventDefault();
        seek(video.currentTime + 5);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        seek(video.currentTime - 5);
      } else if (e.key === "Home") {
        e.preventDefault();
        seek(0);
      } else if (e.key === "End") {
        e.preventDefault();
        seek(dur - 0.2);
      }
    });

    chaps.forEach((c) =>
      c.addEventListener("click", () => seek(Number(c.dataset.start || 0), true))
    );
  }
})();
