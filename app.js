(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ==================== 1. Scroll Reveal ====================
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // ==================== 2. Apple-Style 3D Scroll Engine ====================
  const hero3D = document.getElementById("hero3D");
  const scrollSection = document.getElementById("experience");
  const deviceRig = document.getElementById("deviceRig");
  const beats = Array.from(document.querySelectorAll(".beat"));
  const rigDeviceLabel = document.getElementById("rigDeviceLabel");
  const rigCardKicker = document.getElementById("rigCardKicker");
  const rigCardTitle = document.getElementById("rigCardTitle");
  const rigScaleBadge = document.getElementById("rigScaleBadge");
  const calloutLeft = document.getElementById("calloutLeft");
  const calloutRight = document.getElementById("calloutRight");

  let mouseX = 0;
  let mouseY = 0;
  let ticking = false;

  window.addEventListener(
    "mousemove",
    (e) => {
      if (prefersReduced) return;
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      requestUpdate();
    },
    { passive: true }
  );

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function updateScroll3D() {
    ticking = false;
    if (prefersReduced) return;

    const scrollY = window.scrollY;
    const vh = window.innerHeight;

    // A) Hero 3D subtle tilt & depth push on scroll
    if (hero3D) {
      const heroProgress = clamp(scrollY / (vh * 0.9), 0, 1);
      const rotX = lerp(0, 10, heroProgress) - mouseY * 3.5;
      const rotY = mouseX * 4.5;
      const scale = lerp(1, 0.94, heroProgress);
      const transY = lerp(0, -18, heroProgress);
      hero3D.style.transform = `translate3d(0, ${transY}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }

    // B) 300vh Sticky 3D Product Showcase
    if (scrollSection && deviceRig) {
      const rect = scrollSection.getBoundingClientRect();
      const scrollable = Math.max(1, scrollSection.offsetHeight - vh);
      const progress = clamp(-rect.top / scrollable, 0, 1);

      let activeBeat = 0;
      if (progress >= 0.66) {
        activeBeat = 2;
      } else if (progress >= 0.33) {
        activeBeat = 1;
      }

      beats.forEach((b, idx) => {
        b.classList.toggle("is-active", idx === activeBeat);
      });

      // Continuous 3D choreography across the 3 beats
      let rotY = 0;
      let rotX = 0;
      let scale = 1;

      if (progress < 0.33) {
        // Beat 1: Sweeps from dramatic 3D side angle into crisp front-facing frameless view
        const t = progress / 0.33;
        rotY = lerp(-24, 4, t);
        rotX = lerp(12, 2, t);
        scale = lerp(0.92, 1.0, t);

        deviceRig.classList.remove("is-unfolded", "show-shot");
        deviceRig.classList.add("show-hud");
        rigDeviceLabel.textContent = "Pixel 9 Pro";
        rigCardKicker.textContent = "FRAMELESS WINDOW";
        rigCardTitle.textContent = "Low Latency";
        rigScaleBadge.textContent = "Fit";
        if (calloutLeft) calloutLeft.innerHTML = 'Option + Drag<small>Move window anywhere</small>';
        if (calloutRight) calloutRight.innerHTML = '60 FPS H.264<small>VideoToolbox Hardware</small>';
      } else if (progress < 0.66) {
        // Beat 2: Unfolds into Galaxy Z Fold Main Display at 1:1 physical scale
        const t = (progress - 0.33) / 0.33;
        rotY = lerp(4, -10, t);
        rotX = lerp(2, 6, t);
        scale = lerp(1.0, 0.96, t);

        deviceRig.classList.add("is-unfolded", "show-hud");
        deviceRig.classList.remove("show-shot");
        rigDeviceLabel.textContent = "Galaxy Z Fold5 • Main";
        rigCardKicker.textContent = "1:1 REAL PHYSICAL SCALE";
        rigCardTitle.textContent = "1812 × 2176";
        rigScaleBadge.textContent = "1:1 Real";
        if (calloutLeft) calloutLeft.innerHTML = 'Dual-Screen Ready<small>Cover ↔ Main Switch</small>';
        if (calloutRight) calloutRight.innerHTML = '1:1 Millimeter Scale<small>CGDisplayScreenSize</small>';
      } else {
        // Beat 3: Real App UI showcase (Easy Mode QR & Zero-Cable)
        const t = (progress - 0.66) / 0.34;
        rotY = lerp(-10, 8, t);
        rotX = lerp(6, 0, t);
        scale = lerp(0.96, 1.02, t);

        deviceRig.classList.remove("is-unfolded", "show-hud");
        deviceRig.classList.add("show-shot");
        if (calloutLeft) calloutLeft.innerHTML = 'No Developer Options<small>Easy Mode QR + Bonjour</small>';
        if (calloutRight) calloutRight.innerHTML = 'Zero-Install Pro Mode<small>USB &amp; Wireless ADB</small>';
      }

      const finalRotY = rotY + mouseX * 6;
      const finalRotX = rotX - mouseY * 4;
      deviceRig.style.transform = `rotateY(${finalRotY.toFixed(2)}deg) rotateX(${finalRotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll3D);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  updateScroll3D();

  // ==================== 3. Easy Mode vs Pro Mode Switcher ====================
  const modeData = {
    easy: {
      image: "assets/screenshot-easy-mode.png",
      badge: "No Developer Options",
      title: "Pair over Wi-Fi with a 6-character code.",
      desc: "Install remothp.apk on your Android phone, join the same Wi-Fi or phone hotspot, and select your Mac discovered via Bonjour. Enter the code and start mirroring.",
      checks: [
        "No Developer Options or USB cable needed",
        "Automatic IPv4 Bonjour / NSD discovery on local Wi-Fi",
        "Never-sleep standby overlay + 1% ultra-dim OLED mode (Moon button)",
        "Live Fold / Unfold window resize on Android 8.0–15 without disconnecting"
      ]
    },
    pro: {
      image: "assets/screenshot-pro-mode.png",
      badge: "Zero-Install ADB",
      title: "Bundled scrcpy-server v3.1 over USB or Wi-Fi.",
      desc: "Nothing to install on Android. RemotHP pushes scrcpy-server to /data/local/tmp, forwards local TCP ports, and discovers Android 11+ Wireless Debugging via mDNS.",
      checks: [
        "No APK installation on Android",
        "True physical screen-off control (manual or auto-off on connect, like iPhone Mirroring)",
        "Android 11+ Wireless Pairing (adb pair) and 1-click USB-to-Wi-Fi switch",
        "Live Fold / Unfold resize & multi-display switching (Cover / Main)"
      ]
    }
  };

  const modeTabs = document.querySelectorAll(".mode-tab");
  const modeImage = document.getElementById("modeImage");
  const modeBadge = document.getElementById("modeBadge");
  const modeTitle = document.getElementById("modeTitle");
  const modeDesc = document.getElementById("modeDesc");
  const modeChecks = document.getElementById("modeChecks");

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.mode;
      const cfg = modeData[key];
      if (!cfg) return;

      modeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      modeImage.src = cfg.image;
      modeBadge.textContent = cfg.badge;
      modeTitle.textContent = cfg.title;
      modeDesc.textContent = cfg.desc;
      modeChecks.innerHTML = cfg.checks.map((item) => `<li>${item}</li>`).join("");
    });
  });

  // ==================== 4. Architecture Blueprint Lightbox ====================
  const blueprintTrigger = document.getElementById("blueprintTrigger");
  const lightbox = document.getElementById("lightbox");
  if (blueprintTrigger && lightbox) {
    blueprintTrigger.addEventListener("click", () => lightbox.classList.add("is-open"));
    lightbox.addEventListener("click", () => lightbox.classList.remove("is-open"));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lightbox.classList.remove("is-open");
    });
  }
})();
