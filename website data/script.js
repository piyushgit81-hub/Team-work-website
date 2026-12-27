/* ======================================================
   TeamWork — Interactive Logic
   • 5-second Background Slideshow (with pause/play & dots)
   • User Registration / Login with MANDATORY Idea Field
   • Live Community Ideas Board (localStorage + upvote + filter)
   • Language Switcher (EN / HI / ES)
   • Accessibility Controls (Text Size, High Contrast, Motion)
   • Modals, Source Filters, Counters, Smooth Scroll Spy
   ====================================================== */

(() => {
  "use strict";

  const STORAGE_KEYS = {
    user: "teamwork_current_user",
    members: "teamwork_members",
    ideas: "teamwork_ideas",
    votes: "teamwork_upvoted_ids",
    contrast: "teamwork_high_contrast",
    fontScale: "teamwork_font_scale",
  };

  const DEFAULT_IDEAS = [
    {
      id: "seed-1",
      name: "Ananya Sharma",
      age: 26,
      gender: "Female",
      email: "ananya@example.com",
      category: "Education",
      idea: "Start weekend neighborhood reading circles using donated schoolbooks and invite college volunteers to mentor children from low-income families.",
      votes: 34,
      createdAt: "2 days ago",
      isSeed: true,
    },
    {
      id: "seed-2",
      name: "Rohan Mehta",
      age: 31,
      gender: "Male",
      email: "rohan@example.com",
      category: "Assistive Tech",
      idea: "Organize monthly repair camps for wheelchairs, crutches, and hearing aids so families do not have to pay steep replacement costs.",
      votes: 48,
      createdAt: "3 days ago",
      isSeed: true,
    },
    {
      id: "seed-3",
      name: "Priya Das",
      age: 29,
      gender: "Female",
      email: "priya@example.com",
      category: "Livelihood",
      idea: "Launch remote customer-support and data-entry bootcamps tailored for persons with mobility disabilities so they can earn independently from home.",
      votes: 41,
      createdAt: "4 days ago",
      isSeed: true,
    },
    {
      id: "seed-4",
      name: "Kabir Singh",
      age: 35,
      gender: "Male",
      email: "kabir@example.com",
      category: "Food & Shelter",
      idea: "Partner with local bakeries and cafeterias to safely pack surplus evening meals and deliver them to elderly and economically weak households.",
      votes: 29,
      createdAt: "5 days ago",
      isSeed: true,
    },
    {
      id: "seed-5",
      name: "Neha Kulkarni",
      age: 24,
      gender: "Female",
      email: "neha@example.com",
      category: "Mobility",
      idea: "Map every public shop, clinic, and bus stop in the area with ramp access ratings so wheelchair users can plan stress-free trips.",
      votes: 37,
      createdAt: "6 days ago",
      isSeed: true,
    },
    {
      id: "seed-6",
      name: "Vikram Patel",
      age: 42,
      gender: "Male",
      email: "vikram@example.com",
      category: "Healthcare",
      idea: "Set up quarterly free eye checkups and low-cost prescription glasses drives for daily-wage workers and seniors.",
      votes: 26,
      createdAt: "1 week ago",
      isSeed: true,
    },
  ];

  const RESOURCE_DETAILS = {
    scholarship: {
      tag: "Financial Aid",
      title: "Scholarship & Fee-Waiver Guide",
      body: "Use this checklist to help economically weak students access education grants and waivers.",
      bullets: [
        "Collect income certificate, school ID, and recent report cards.",
        "Check state & national scholarship portals before semester deadlines.",
        "Connect with TeamWork mentors via 9045903783 for free form-filling help.",
      ],
    },
    mobility: {
      tag: "Assistive Tools",
      title: "Mobility & Sensory Aid Directory",
      body: "Practical aids that improve daily independence and confidence for persons with disabilities.",
      bullets: [
        "Lightweight manual wheelchairs, walkers, and adjustable crutches.",
        "Large-print books, Braille slates, and free open-source screen readers.",
        "Hearing aid testing camps and refurbished device matching.",
      ],
    },
    literacy: {
      tag: "Education & Skills",
      title: "Free Digital Literacy Tracks",
      body: "Self-paced learning pathways built for first-time learners and persons seeking flexible jobs.",
      bullets: [
        "Basic smartphone safety, banking, and online form navigation.",
        "Beginner office tools, typing, and spoken English confidence.",
        "Accessible remote-work readiness sessions for inclusive hiring.",
      ],
    },
    micro: {
      tag: "Financial Aid",
      title: "Micro-Business Starter Kit",
      body: "Simple templates to help families launch dignified home-based livelihoods.",
      bullets: [
        "Low-cost startup budgeting sheet for tailoring, food, or craft goods.",
        "Community WhatsApp/catalog marketing tips for local sales.",
        "Connecting small makers with cooperative buying groups.",
      ],
    },
    home: {
      tag: "Assistive Tools",
      title: "Accessible Home Checklist",
      body: "Budget-friendly safety and accessibility upgrades for homes and community centers.",
      bullets: [
        "Non-slip bath mats and sturdy wall grab bars.",
        "Gentle entry ramps with clear contrast edge tape.",
        "Even warm lighting and wide, clutter-free walking paths.",
      ],
    },
    helpline: {
      tag: "Helplines",
      title: "Direct Support & Guidance Desk",
      body: "Reach our friendly TeamWork coordinators directly for guidance or volunteer coordination.",
      bullets: [
        "Call 9045903783 (Mon – Sun, 8:00 AM – 9:00 PM).",
        "Email support@teamwork-help.org with your idea or assistance request.",
        "Priority callbacks for urgent disability or medical referrals.",
      ],
    },
  };

  const I18N = {
    en: {
      nav_goal: "Goal",
      nav_know: "Know Us",
      nav_sources: "Sources",
      nav_customers: "Customers",
      nav_contact: "Contact us",
      nav_login: "Login",
      hero_badge: "Community Powered • Equity & Inclusion",
      hero_title: 'Every Hand Raised Builds a <span class="accent-text">Fairer Tomorrow</span>',
      hero_subtitle:
        "Together, we turn compassion into practical ideas that uplift economically weak families and empower persons with disabilities with dignity, resources, and opportunity.",
      hero_cta_primary: "Share Your Idea",
      hero_cta_secondary: "Explore Our Goal",
      form_title: "Join TeamWork & Share Your Idea",
      form_subtitle:
        "Fill your details to log in. Sharing one idea to help economically weak or disabled people is <strong>mandatory</strong>.",
    },
    hi: {
      nav_goal: "लक्ष्य",
      nav_know: "हमारे बारे में",
      nav_sources: "संसाधन",
      nav_customers: "समुदाय",
      nav_contact: "संपर्क करें",
      nav_login: "लॉग इन",
      hero_badge: "सामुदायिक पहल • समानता और समावेशन",
      hero_title: 'हर उठा हुआ हाथ एक <span class="accent-text">बेहतर कल</span> बनाता है',
      hero_subtitle:
        "हम सब मिलकर आर्थिक रूप से कमजोर परिवारों और दिव्यांगजनों को सम्मान, संसाधन और अवसर देने के लिए व्यावहारिक विचारों को हकीकत में बदलते हैं।",
      hero_cta_primary: "अपना विचार साझा करें",
      hero_cta_secondary: "हमारा लक्ष्य देखें",
      form_title: "टीमवर्क से जुड़ें और विचार साझा करें",
      form_subtitle:
        "लॉग इन करने के लिए अपना विवरण भरें। आर्थिक रूप से कमजोर या दिव्यांग लोगों की मदद के लिए एक विचार लिखना <strong>अनिवार्य</strong> है।",
    },
    es: {
      nav_goal: "Objetivo",
      nav_know: "Conócenos",
      nav_sources: "Recursos",
      nav_customers: "Comunidad",
      nav_contact: "Contacto",
      nav_login: "Acceder",
      hero_badge: "Comunidad Unida • Equidad e Inclusión",
      hero_title: 'Cada Mano Levantada Construye un <span class="accent-text">Futuro Justo</span>',
      hero_subtitle:
        "Juntos convertimos la compasión en ideas prácticas que apoyan a familias vulnerables y empoderan a personas con discapacidad.",
      hero_cta_primary: "Comparte tu Idea",
      hero_cta_secondary: "Ver Objetivo",
      form_title: "Únete a TeamWork y Comparte tu Idea",
      form_subtitle:
        "Completa tus datos para iniciar sesión. Compartir una idea solidaria es <strong>obligatorio</strong>.",
    },
  };

  /* -------------------- HELPERS -------------------- */
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota errors */
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initialsOf(name) {
    const parts = (name || "U").trim().split(/\s+/);
    return (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
  }

  function showToast(message, type = "info") {
    const container = $("#toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon =
      type === "success"
        ? "ri-checkbox-circle-fill"
        : type === "error"
        ? "ri-error-warning-fill"
        : "ri-information-fill";
    toast.innerHTML = `<i class="${icon}"></i><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  /* -------------------- STATE -------------------- */
  let currentUser = safeRead(STORAGE_KEYS.user, null);
  let members = safeRead(STORAGE_KEYS.members, {});
  let ideas = safeRead(STORAGE_KEYS.ideas, null);
  if (!Array.isArray(ideas) || ideas.length === 0) {
    ideas = [...DEFAULT_IDEAS];
    safeWrite(STORAGE_KEYS.ideas, ideas);
  }
  let upvotedIds = new Set(safeRead(STORAGE_KEYS.votes, []));
  let activeIdeaCat = "All";
  let ideaSearchQuery = "";

  /* -------------------- 5-SECOND BACKGROUND SLIDESHOW -------------------- */
  const slides = $$(".slide", $("#hero-slideshow"));
  const dotsWrap = $("#slide-dots");
  const slideCaption = $("#slide-caption");
  const pauseIcon = $("#slide-pause-icon");
  const SLIDE_INTERVAL = 5000;
  let slideIdx = 0;
  let slideTimer = null;
  let isPaused = false;

  // Build indicator dots
  slides.forEach((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `slide-dot${i === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Go to slide ${i + 1}: ${slide.dataset.caption}`);
    dot.setAttribute("role", "tab");
    dot.addEventListener("click", () => goToSlide(i, true));
    dotsWrap.appendChild(dot);
  });

  const dots = $$(".slide-dot", dotsWrap);

  function renderSlide() {
    slides.forEach((s, i) => s.classList.toggle("active", i === slideIdx));
    dots.forEach((d, i) => {
      // Restart progress animation cleanly when switching to active
      d.classList.remove("active");
      if (i === slideIdx) {
        void d.offsetWidth;
        d.classList.add("active");
      }
      d.setAttribute("aria-selected", String(i === slideIdx));
    });
    const label = slides[slideIdx]?.dataset.caption || "";
    slideCaption.textContent = `${slideIdx + 1} / ${slides.length} · ${label}`;
  }

  function startSlideshow() {
    stopSlideshow();
    if (isPaused) return;
    slideTimer = setInterval(() => {
      slideIdx = (slideIdx + 1) % slides.length;
      renderSlide();
    }, SLIDE_INTERVAL);
  }

  function stopSlideshow() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  function goToSlide(idx, restartTimer = false) {
    slideIdx = (idx + slides.length) % slides.length;
    renderSlide();
    if (restartTimer) startSlideshow();
  }

  function toggleSlideshowPause() {
    isPaused = !isPaused;
    document.body.classList.toggle("motion-paused", isPaused);
    pauseIcon.className = isPaused ? "ri-play-line" : "ri-pause-line";
    $("#slide-pause").setAttribute(
      "aria-label",
      isPaused ? "Resume background slideshow" : "Pause background slideshow"
    );
    const toggleBtn = $("#motion-toggle");
    if (toggleBtn) {
      toggleBtn.innerHTML = isPaused
        ? '<i class="ri-play-circle-line"></i> Resume Slideshow'
        : '<i class="ri-pause-circle-line"></i> Pause Slideshow';
    }
    if (isPaused) {
      stopSlideshow();
      showToast("Background slideshow paused");
    } else {
      startSlideshow();
      showToast("Background slideshow resumed (changes every 5s)");
    }
  }

  $("#slide-prev").addEventListener("click", () => goToSlide(slideIdx - 1, true));
  $("#slide-next").addEventListener("click", () => goToSlide(slideIdx + 1, true));
  $("#slide-pause").addEventListener("click", toggleSlideshowPause);

  // Subtle parallax guard + start
  renderSlide();
  startSlideshow();

  /* -------------------- HEADER, DROPDOWNS & MOBILE NAV -------------------- */
  const header = $("#header");
  const navMenu = $("#nav-menu");
  const hamburger = $("#hamburger-btn");

  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
      updateScrollSpy();
    },
    { passive: true }
  );

  function updateScrollSpy() {
    const sections = ["goal", "know-us", "sources", "customers"];
    const scrollPos = window.scrollY + 130;
    let active = "";
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) active = id;
    });
    $$(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${active}`);
    });
  }

  hamburger.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.innerHTML = open ? '<i class="ri-close-line"></i>' : '<i class="ri-menu-3-line"></i>';
  });

  $$(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.innerHTML = '<i class="ri-menu-3-line"></i>';
    });
  });

  // Dropdown toggles
  function setupDropdown(btnId, menuId) {
    const btn = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains("open");
      $$(".dropdown-menu").forEach((m) => m.classList.remove("open"));
      $$("[aria-haspopup='true']").forEach((b) => b.setAttribute("aria-expanded", "false"));
      menu.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  }
  setupDropdown("lang-btn", "lang-menu");
  setupDropdown("a11y-btn", "a11y-menu");

  document.addEventListener("click", () => {
    $$(".dropdown-menu").forEach((m) => m.classList.remove("open"));
    $$("[aria-haspopup='true']").forEach((b) => b.setAttribute("aria-expanded", "false"));
  });
  $$(".dropdown-menu").forEach((m) => m.addEventListener("click", (e) => e.stopPropagation()));

  /* -------------------- LANGUAGE SWITCHER -------------------- */
  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key === "nav_login" && currentUser) return;
      if (dict[key]) el.innerHTML = dict[key];
    });
    $$("#lang-menu .dropdown-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    document.documentElement.lang = lang;
  }

  $$("#lang-menu .dropdown-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
      $("#lang-menu").classList.remove("open");
      showToast(`Language changed to ${btn.textContent.trim()}`, "success");
    });
  });

  /* -------------------- ACCESSIBILITY CONTROLS -------------------- */
  let fontScale = Number(safeRead(STORAGE_KEYS.fontScale, 1)) || 1;
  document.documentElement.style.setProperty("--font-scale", String(fontScale));

  if (safeRead(STORAGE_KEYS.contrast, false)) {
    document.body.classList.add("high-contrast");
  }

  function setFontScale(next) {
    fontScale = Math.min(1.22, Math.max(0.88, Math.round(next * 100) / 100));
    document.documentElement.style.setProperty("--font-scale", String(fontScale));
    safeWrite(STORAGE_KEYS.fontScale, fontScale);
  }

  $("#font-inc").addEventListener("click", () => setFontScale(fontScale + 0.08));
  $("#font-dec").addEventListener("click", () => setFontScale(fontScale - 0.08));
  $("#font-reset").addEventListener("click", () => setFontScale(1));

  $("#contrast-toggle").addEventListener("click", () => {
    const active = document.body.classList.toggle("high-contrast");
    safeWrite(STORAGE_KEYS.contrast, active);
    showToast(active ? "High contrast mode enabled" : "Standard contrast restored");
  });

  $("#motion-toggle").addEventListener("click", toggleSlideshowPause);

  /* -------------------- MODALS -------------------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (id === "login-modal") syncLoginModalView();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  $$("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  $$(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal-backdrop:not(.hidden)").forEach((m) => closeModal(m.id));
    }
  });

  $("#header-login-btn").addEventListener("click", () => openModal("login-modal"));
  $("#support-btn").addEventListener("click", () => openModal("support-modal"));
  $("#hero-share-cta").addEventListener("click", () => {
    $("#join-card").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => ($("#user-name").value ? $("#user-idea") : $("#user-name")).focus(), 420);
  });
  $("#empty-add-idea-btn").addEventListener("click", () => {
    $("#join-card").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => $("#user-idea").focus(), 420);
  });

  // Modal tabs
  $$(".modal-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".modal-tab").forEach((t) => t.classList.toggle("active", t === tab));
      const isSignup = tab.dataset.authTab === "signup";
      $("#modal-signup-form").classList.toggle("hidden", !isSignup);
      $("#modal-signin-form").classList.toggle("hidden", isSignup);
    });
  });

  /* -------------------- CATEGORY CHIPS & CHAR COUNTER -------------------- */
  $$("#hero-category-chips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$("#hero-category-chips .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      $("#user-category").value = chip.dataset.cat;
    });
  });

  $("#user-idea").addEventListener("input", (e) => {
    $("#hero-char-count").textContent = `${e.target.value.length} / 500`;
  });

  /* -------------------- VALIDATION & SUBMISSION -------------------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(inputEl, errEl, msg) {
    if (errEl) errEl.textContent = msg;
    if (inputEl) inputEl.classList.toggle("invalid", Boolean(msg));
  }

  function validateFullProfile({ nameEl, ageEl, genderEl, emailEl, ideaEl, prefix }) {
    let ok = true;
    const name = nameEl.value.trim();
    const age = Number(ageEl.value);
    const gender = genderEl.value;
    const email = emailEl.value.trim().toLowerCase();
    const idea = ideaEl.value.trim();

    if (name.length < 2) {
      setError(nameEl, $(`#${prefix}err-name`), "Please enter your full name.");
      ok = false;
    } else setError(nameEl, $(`#${prefix}err-name`), "");

    if (!Number.isFinite(age) || age < 10 || age > 120) {
      setError(ageEl, $(`#${prefix}err-age`), "Enter a valid age (10–120).");
      ok = false;
    } else setError(ageEl, $(`#${prefix}err-age`), "");

    if (!gender) {
      setError(genderEl, $(`#${prefix}err-gender`), "Please select your gender.");
      ok = false;
    } else setError(genderEl, $(`#${prefix}err-gender`), "");

    if (!EMAIL_RE.test(email)) {
      setError(emailEl, $(`#${prefix}err-email`), "Enter a valid email address.");
      ok = false;
    } else setError(emailEl, $(`#${prefix}err-email`), "");

    if (idea.length < 15) {
      setError(
        ideaEl,
        $(`#${prefix}err-idea`),
        "Mandatory: Please share an idea (at least 15 characters) to help others."
      );
      ok = false;
    } else setError(ideaEl, $(`#${prefix}err-idea`), "");

    return ok ? { name, age, gender, email, idea } : null;
  }

  function completeLoginAndPost({ name, age, gender, email, category, idea }) {
    const profile = { name, age, gender, email };
    currentUser = profile;
    members[email] = profile;
    safeWrite(STORAGE_KEYS.user, currentUser);
    safeWrite(STORAGE_KEYS.members, members);

    const newIdea = {
      id: `idea-${Date.now()}`,
      name,
      age,
      gender,
      email,
      category: category || "Education",
      idea,
      votes: 1,
      createdAt: "Just now",
      isMine: true,
    };

    ideas.unshift(newIdea);
    upvotedIds.add(newIdea.id);
    safeWrite(STORAGE_KEYS.ideas, ideas);
    safeWrite(STORAGE_KEYS.votes, [...upvotedIds]);

    updateUserUI();
    renderIdeas();
    showToast(`Welcome ${name}! Logged in & your idea is now live.`, "success");
  }

  // Hero Form Submit
  $("#hero-idea-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = validateFullProfile({
      nameEl: $("#user-name"),
      ageEl: $("#user-age"),
      genderEl: $("#user-gender"),
      emailEl: $("#user-email"),
      ideaEl: $("#user-idea"),
      prefix: "",
    });
    if (!data) {
      showToast("Please complete all required fields including your idea.", "error");
      return;
    }
    completeLoginAndPost({ ...data, category: $("#user-category").value });
    $("#user-idea").value = "";
    $("#hero-char-count").textContent = "0 / 500";
    // Smoothly scroll to show their new idea card if desired or highlight
    $("#hero-loggedin-banner").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Modal Signup Submit
  $("#modal-signup-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = validateFullProfile({
      nameEl: $("#m-name"),
      ageEl: $("#m-age"),
      genderEl: $("#m-gender"),
      emailEl: $("#m-email"),
      ideaEl: $("#m-idea"),
      prefix: "m-",
    });
    if (!data) return;
    completeLoginAndPost({ ...data, category: $("#m-cat").value });
    $("#m-idea").value = "";
    syncLoginModalView();
  });

  // Modal Quick Login Submit (Email + Mandatory Idea)
  $("#modal-signin-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailEl = $("#s-email");
    const ideaEl = $("#s-idea");
    const email = emailEl.value.trim().toLowerCase();
    const idea = ideaEl.value.trim();
    let ok = true;

    if (!EMAIL_RE.test(email)) {
      setError(emailEl, $("#s-err-email"), "Please enter a valid email address.");
      ok = false;
    } else setError(emailEl, $("#s-err-email"), "");

    if (idea.length < 15) {
      setError(
        ideaEl,
        $("#s-err-idea"),
        "Mandatory: Share one idea (min 15 characters) to complete login."
      );
      ok = false;
    } else setError(ideaEl, $("#s-err-idea"), "");

    if (!ok) return;

    const existing = members[email];
    const fallbackName = email.split("@")[0].replace(/[._-]/g, " ");
    const formattedName = fallbackName.replace(/\b\w/g, (c) => c.toUpperCase());

    completeLoginAndPost({
      name: existing?.name || formattedName,
      age: existing?.age || 25,
      gender: existing?.gender || "Prefer not to say",
      email,
      category: $("#s-cat").value,
      idea,
    });
    $("#s-idea").value = "";
    syncLoginModalView();
  });

  // Add another idea button inside logged-in banner/profile
  $("#hero-add-another-btn").addEventListener("click", () => {
    $("#user-idea").focus();
  });

  $("#profile-new-idea-btn").addEventListener("click", () => {
    closeModal("login-modal");
    $("#join-card").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => $("#user-idea").focus(), 420);
  });

  // Logout
  $("#logout-btn").addEventListener("click", () => {
    currentUser = null;
    try {
      localStorage.removeItem(STORAGE_KEYS.user);
    } catch {
      /* ignore */
    }
    updateUserUI();
    syncLoginModalView();
    showToast("You have logged out.");
  });

  function updateUserUI() {
    const loginBtn = $("#header-login-btn");
    const loginLabel = $("#header-login-label");
    const banner = $("#hero-loggedin-banner");

    if (currentUser) {
      const firstName = currentUser.name.split(" ")[0];
      loginBtn.classList.add("logged-in");
      loginLabel.textContent = firstName;

      banner.classList.remove("hidden");
      $("#hero-user-avatar").textContent = initialsOf(currentUser.name);
      $("#hero-user-name").textContent = firstName;
      $("#hero-user-meta").textContent = `${currentUser.age} yrs • ${currentUser.gender} • ${currentUser.email}`;

      // Pre-fill profile fields for convenient second submissions
      if (!$("#user-name").value) $("#user-name").value = currentUser.name;
      if (!$("#user-age").value) $("#user-age").value = currentUser.age;
      if (!$("#user-gender").value) $("#user-gender").value = currentUser.gender;
      if (!$("#user-email").value) $("#user-email").value = currentUser.email;
    } else {
      loginBtn.classList.remove("logged-in");
      const lang = document.documentElement.lang || "en";
      loginLabel.textContent = (I18N[lang] || I18N.en).nav_login;
      banner.classList.add("hidden");
    }

    $("#hero-ideas-count").textContent = String(ideas.length);
  }

  function syncLoginModalView() {
    const authView = $("#modal-auth-view");
    const profileView = $("#modal-profile-view");

    if (currentUser) {
      authView.classList.add("hidden");
      profileView.classList.remove("hidden");
      $("#profile-avatar").textContent = initialsOf(currentUser.name);
      $("#profile-name").textContent = currentUser.name;
      $("#profile-details").textContent = `${currentUser.age} yrs · ${currentUser.gender} · ${currentUser.email}`;
      const myIdeas = ideas.filter((i) => i.email === currentUser.email);
      $("#profile-idea-count").textContent = String(myIdeas.length);
      const list = $("#profile-ideas-list");
      list.innerHTML = myIdeas.length
        ? myIdeas
            .map(
              (item) => `
            <div class="profile-idea-item">
              <strong>${escapeHTML(item.category)}</strong>
              <p>${escapeHTML(item.idea)}</p>
            </div>`
            )
            .join("")
        : `<p style="text-align:center;color:var(--text-muted);font-size:0.85rem;">No ideas submitted yet.</p>`;
    } else {
      authView.classList.remove("hidden");
      profileView.classList.add("hidden");
    }
  }

  /* -------------------- LIVE IDEAS BOARD -------------------- */
  function tagClassFor(cat) {
    if (cat === "Assistive Tech" || cat === "Mobility") return "tag-coral";
    if (cat === "Education" || cat === "Livelihood") return "tag-sage";
    if (cat === "Healthcare" || cat === "Food & Shelter") return "tag-gold";
    return "";
  }

  function renderIdeas() {
    const grid = $("#ideas-grid");
    const empty = $("#ideas-empty");
    const q = ideaSearchQuery.trim().toLowerCase();

    const filtered = ideas.filter((item) => {
      const catOk = activeIdeaCat === "All" || item.category === activeIdeaCat;
      const qOk =
        !q ||
        item.idea.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    $("#hero-ideas-count").textContent = String(ideas.length);

    if (filtered.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = filtered
      .map((item) => {
        const voted = upvotedIds.has(item.id);
        const isMine = currentUser && item.email === currentUser.email;
        return `
        <article class="idea-card${isMine ? " mine" : ""}">
          <div class="idea-card-top">
            <span class="source-tag ${tagClassFor(item.category)}">${escapeHTML(item.category)}</span>
            ${isMine ? '<span class="mine-badge">Your Idea</span>' : `<span class="author-meta">${escapeHTML(item.createdAt || "")}</span>`}
          </div>
          <p class="idea-body">“${escapeHTML(item.idea)}”</p>
          <div class="idea-card-foot">
            <div class="author-info">
              <span class="author-avatar">${escapeHTML(initialsOf(item.name))}</span>
              <div>
                <div class="author-name">${escapeHTML(item.name)}</div>
                <div class="author-meta">${escapeHTML(item.age)} yrs · ${escapeHTML(item.gender)}</div>
              </div>
            </div>
            <button type="button" class="upvote-btn${voted ? " voted" : ""}" data-vote-id="${escapeHTML(item.id)}" aria-label="Upvote idea by ${escapeHTML(item.name)}">
              <i class="${voted ? "ri-heart-fill" : "ri-heart-line"}"></i>
              <span>${item.votes}</span>
            </button>
          </div>
        </article>`;
      })
      .join("");

    $$("[data-vote-id]", grid).forEach((btn) => {
      btn.addEventListener("click", () => toggleVote(btn.dataset.voteId));
    });
  }

  function toggleVote(id) {
    const target = ideas.find((i) => i.id === id);
    if (!target) return;
    if (upvotedIds.has(id)) {
      upvotedIds.delete(id);
      target.votes = Math.max(0, target.votes - 1);
    } else {
      upvotedIds.add(id);
      target.votes += 1;
      showToast("Thanks for supporting this idea!", "success");
    }
    safeWrite(STORAGE_KEYS.ideas, ideas);
    safeWrite(STORAGE_KEYS.votes, [...upvotedIds]);
    renderIdeas();
  }

  $$("#idea-filters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $$("#idea-filters .filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeIdeaCat = pill.dataset.ideaCat;
      renderIdeas();
    });
  });

  $("#ideas-search").addEventListener("input", (e) => {
    ideaSearchQuery = e.target.value;
    renderIdeas();
  });

  /* -------------------- SOURCES FILTER & MODAL -------------------- */
  $$("#source-filters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $$("#source-filters .filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const filter = pill.dataset.filter;
      $$("#sources-grid .source-card").forEach((card) => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.type !== filter);
      });
    });
  });

  $$("[data-resource]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = RESOURCE_DETAILS[btn.dataset.resource];
      if (!info) return;
      $("#res-modal-tag").textContent = info.tag;
      $("#resource-modal-title").textContent = info.title;
      $("#res-modal-body").innerHTML = `
        <p>${escapeHTML(info.body)}</p>
        <ul>${info.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}</ul>
      `;
      openModal("resource-modal");
    });
  });

  /* -------------------- CONTACT FORM -------------------- */
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#c-name").value.trim();
    const email = $("#c-email").value.trim();
    const msg = $("#c-msg").value.trim();
    if (!name || !EMAIL_RE.test(email) || msg.length < 5) {
      showToast("Please enter your name, a valid email, and a short message.", "error");
      return;
    }
    e.target.reset();
    showToast(`Thank you ${name}! We received your message and will reply soon.`, "success");
  });

  /* -------------------- SCROLL REVEAL & COUNTERS -------------------- */
  let countersStarted = false;
  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    $$(".counter-num").forEach((el) => {
      const target = Number(el.dataset.target);
      const start = performance.now();
      const dur = 1200;
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString() + "+";
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.classList.contains("counters-grid")) {
            animateCounters();
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  $$(".reveal").forEach((el) => observer.observe(el));

  /* -------------------- INITIAL RENDER -------------------- */
  updateUserUI();
  renderIdeas();
})();
