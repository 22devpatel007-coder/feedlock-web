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

  // Live Interactive Android Phone in Hero
  const views = Array.from(document.querySelectorAll(".d-view"));
  const tabs = Array.from(document.querySelectorAll(".device-tab"));
  const pauseBar = document.getElementById("d-pause-fill");
  const pauseLabel = document.getElementById("d-pause-sec");
  const lockTimer = document.getElementById("d-lock-timer");
  const goalArc = document.getElementById("d-goal-arc");
  const phoneTasks = Array.from(document.querySelectorAll(".d-task"));
  const tasksLeft = document.getElementById("d-tasks-left");
  const reelTimer = document.getElementById("d-reel-timer");

  let activeView = "reels";
  let userPinned = false;
  let cycleTimer = null;
  let pauseSecs = 10;
  let lockSecs = 1794; // 29:54
  let reelSecs = 582;  // 09:42

  const fmt = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };

  const setView = (name, byUser = false) => {
    if (byUser) {
      userPinned = true;
      if (cycleTimer) {
        clearInterval(cycleTimer);
        cycleTimer = null;
      }
    }
    activeView = name;
    views.forEach((v) => v.classList.toggle("active", v.dataset.view === name));
    tabs.forEach((t) => {
      const on = t.dataset.target === name;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });

    if (name === "pause") {
      pauseSecs = 10;
      if (pauseLabel) pauseLabel.textContent = "10s";
      if (pauseBar) pauseBar.style.transform = "scaleX(1)";
      requestAnimationFrame(() => {
        if (pauseBar) pauseBar.style.transform = "scaleX(0.9)";
      });
    }
    if (name === "dash" && goalArc) {
      goalArc.style.strokeDashoffset = "176";
      requestAnimationFrame(() => {
        // 18% of circumference 176 -> ~144
        goalArc.style.strokeDashoffset = "144";
      });
    }
  };

  tabs.forEach((t) => t.addEventListener("click", () => setView(t.dataset.target, true)));

  // Interactive buttons INSIDE the phone
  document.getElementById("d-do-task")?.addEventListener("click", () => setView("dash", true));
  document.getElementById("d-continue")?.addEventListener("click", () => setView("lock", true));

  const syncTaskCount = () => {
    const left = phoneTasks.filter((t) => !t.classList.contains("done")).length;
    if (tasksLeft) tasksLeft.textContent = `${left} left`;
  };

  phoneTasks.forEach((row) => {
    const btn = row.querySelector(".d-done-btn");
    btn?.addEventListener("click", () => {
      const done = row.classList.toggle("done");
      btn.textContent = done ? "✓" : "Done";
      syncTaskCount();
    });
  });

  // Live ticking counters inside phone (every 1s)
  setInterval(() => {
    if (activeView === "reels") {
      reelSecs = reelSecs >= 600 ? 580 : reelSecs + 1;
      if (reelTimer) reelTimer.textContent = fmt(reelSecs);
    } else if (activeView === "pause") {
      pauseSecs = pauseSecs <= 1 ? 10 : pauseSecs - 1;
      if (pauseLabel) pauseLabel.textContent = `${pauseSecs}s`;
      if (pauseBar) pauseBar.style.transform = `scaleX(${pauseSecs / 10})`;
    } else if (activeView === "lock") {
      lockSecs = lockSecs <= 1 ? 1799 : lockSecs - 1;
      if (lockTimer) lockTimer.textContent = fmt(lockSecs);
    }
  }, 1000);

  // Auto-cycle hero phone gently until user clicks a tab
  const order = ["reels", "pause", "lock", "dash"];
  let idx = 0;
  cycleTimer = setInterval(() => {
    if (userPinned) return;
    idx = (idx + 1) % order.length;
    setView(order[idx], false);
  }, 4600);

  // Interactive Focus Tasks section (open editorial list)
  const ltRows = Array.from(document.querySelectorAll(".lt-row"));
  ltRows.forEach((row) => {
    row.setAttribute("aria-pressed", "false");
    row.addEventListener("click", () => {
      const isDone = row.classList.toggle("done");
      row.setAttribute("aria-pressed", String(isDone));
      const check = row.querySelector(".lt-check");
      if (check) check.innerHTML = isDone ? "&#10003;" : "";
    });
  });

  // Product Film Video Player Controls
  const video = document.getElementById("film-video");
  const playOverlay = document.getElementById("film-play");
  const playBtn = document.getElementById("film-toggle");
  const scrub = document.getElementById("film-scrub");
  const fill = document.getElementById("film-fill");
  const timeEl = document.getElementById("film-time");
  const chaps = Array.from(document.querySelectorAll(".chap"));

  if (video) {
    const syncPlay = () => {
      const playing = !video.paused && !video.ended;
      if (playBtn) playBtn.textContent = playing ? "Pause" : "Play";
      playOverlay?.classList.toggle("hidden", playing);
    };

    const toggle = () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    playOverlay?.addEventListener("click", toggle);
    playBtn?.addEventListener("click", toggle);
    video.addEventListener("click", toggle);
    video.addEventListener("play", syncPlay);
    video.addEventListener("pause", syncPlay);
    video.addEventListener("ended", syncPlay);

    const chapStarts = [0, 3.2, 7.8, 12.6, 17.6];
    const markChapter = (t) => {
      let cur = 0;
      for (let i = 0; i < chapStarts.length; i++) {
        if (t >= chapStarts[i] - 0.1) cur = i;
      }
      chaps.forEach((c, i) => c.classList.toggle("active", i === cur));
    };

    const seek = (sec, autoPlay = false) => {
      const dur = Number.isFinite(video.duration) ? video.duration : 24;
      const target = Math.max(0, Math.min(dur - 0.05, sec));
      if (fill) fill.style.width = `${(target / dur) * 100}%`;
      if (timeEl) timeEl.textContent = `${fmt(target)} / ${fmt(dur)}`;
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
      const dur = Number.isFinite(video.duration) ? video.duration : 24;
      if (fill) fill.style.width = `${Math.min(100, (video.currentTime / dur) * 100)}%`;
      if (timeEl) timeEl.textContent = `${fmt(video.currentTime)} / ${fmt(dur)}`;
      markChapter(video.currentTime);
    });

    scrub?.addEventListener("click", (e) => {
      const r = scrub.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      seek(ratio * (Number.isFinite(video.duration) ? video.duration : 24));
    });

    chaps.forEach((c) => c.addEventListener("click", () => seek(Number(c.dataset.start || 0), true)));
  }
})();
