/**
 * Dasari Sai Poojitha — Personal Developer Portfolio Interactions
 * Pure Vanilla JavaScript (no external frameworks)
 */

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  /**
   * Optional configuration for static deployment.
   * Set `formspreeEndpoint` to your Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx")
   * to enable direct HTTP form submissions without opening an email client.
   */
  const PORTFOLIO_CONFIG = {
    contactEmail: "saipoojitha0725@gmail.com",
    formspreeEndpoint: ""
  };

  const PROJECT_DETAILS = {
    carbon: {
      domain: "PROJECT 01 • AI & MACHINE LEARNING",
      title: "Carbon Emission Prediction Using AI & ML",
      description:
        "Developed an AI/ML-based model to analyze environmental data and predict carbon emission levels using Python data-analysis and machine-learning libraries.",
      highlights: [
        "Preprocessed and explored multi-feature environmental datasets using Pandas and NumPy.",
        "Trained and evaluated supervised regression models in Scikit-learn to forecast carbon emission levels.",
        "Created analytical trend and prediction visualizations using Matplotlib to interpret results."
      ],
      tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      imageSrc: "assets/images/project-carbon.png",
      imageAlt: "Environmental analytics dashboard preview showing CO2 emission regression trend plot",
      repoHref: "https://github.com/your-github-username/carbon-emission-prediction"
    },
    resume: {
      domain: "PROJECT 02 • NLP & FLASK WEB APP",
      title: "AI-Based Resume Screening System",
      description:
        "Developed a resume-screening application to extract candidate skills and match profiles against job requirements using NLP and machine-learning concepts.",
      highlights: [
        "Implemented Natural Language Processing (NLP) text preprocessing and skill extraction workflows in Python.",
        "Applied machine learning similarity matching to compare candidate profiles against job descriptions.",
        "Built a Flask web interface backed by SQLite for structured storage and review."
      ],
      tech: ["Python", "NLP", "Machine Learning", "Flask", "SQLite"],
      imageSrc: "assets/images/project-resume.png",
      imageAlt: "Resume-analysis dashboard preview showing NLP skill extraction and Flask SQLite profile matching",
      repoHref: "https://github.com/your-github-username/ai-resume-screening-system"
    },
    expense: {
      domain: "PROJECT 03 • FULL-STACK DJANGO",
      title: "Personal Expense Tracker",
      description:
        "Developed a Python-based application to record expenses, categorize spending and monitor monthly budgets using Django and SQLite.",
      highlights: [
        "Built database models, views, and CRUD workflows with Django and SQLite.",
        "Organized transactions into spending categories to track monthly budget progress.",
        "Designed a clean, responsive HTML and CSS user interface for everyday expense logging."
      ],
      tech: ["Python", "Django", "HTML", "CSS", "SQLite"],
      imageSrc: "assets/images/project-expense.png",
      imageAlt: "Expense-tracking dashboard preview showing category allocation and monthly budget ledger",
      repoHref: "https://github.com/your-github-username/personal-expense-tracker"
    }
  };

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast-region");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
      toast.textContent = "";
    }, 4500);
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Dark default + optional Light mode)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (!toggleBtn || !colorSchemeMeta) return;

    const applyTheme = (theme) => {
      const normalized = theme === "light" ? "light" : "dark";
      colorSchemeMeta.setAttribute("content", normalized);
      document.documentElement.setAttribute("data-theme", normalized);
    };

    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current);

    toggleBtn.addEventListener("click", () => {
      const active = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = active === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (err) {
        /* Session-only theme if storage is disabled */
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === "portfolio-theme" && (event.newValue === "light" || event.newValue === "dark")) {
        applyTheme(event.newValue);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Scroll Chrome & Back-to-Top
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.getElementById("site-header");
    const backToTop = document.getElementById("back-to-top");

    const updateOnScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) {
        header.classList.toggle("is-scrolled", y > 16);
      }
      if (backToTop) {
        backToTop.hidden = y < 420;
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
          top: 0,
          behavior: reducedMotion ? "auto" : "smooth"
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Adaptive Navbar (Wide Inline vs Collapsed Native Popover)
     ------------------------------------------------------------------------ */
  function initAdaptiveNavbar() {
    const header = document.getElementById("site-header");
    const inner = document.getElementById("header-inner");
    const menuBtn = document.getElementById("menu-button");
    const menu = document.getElementById("site-menu");
    if (!header || !inner || !menuBtn || !menu) return;

    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {
        /* Fallback toggle works if offline without polyfill */
      });
    }

    let lastHeaderWidth = 0;

    const updateLayout = () => {
      const wasOpen = !header.classList.contains("is-wide") && menu.matches(":popover-open");

      header.classList.add("is-measuring");
      menu.removeAttribute("popover");
      header.classList.add("is-wide");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        menu.removeAttribute("popover");
        menuBtn.setAttribute("aria-expanded", "false");
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch (err) {
            /* Ignore if browser blocks re-opening during resize */
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    const syncExpanded = () => {
      if (header.classList.contains("is-wide")) {
        menuBtn.setAttribute("aria-expanded", "false");
        return;
      }
      const isOpen = menu.matches(":popover-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    };

    menu.addEventListener("toggle", (event) => {
      if (!header.classList.contains("is-wide")) {
        menuBtn.setAttribute("aria-expanded", String(event.newState === "open" || menu.matches(":popover-open")));
      }
    });

    menuBtn.addEventListener("click", () => {
      requestAnimationFrame(syncExpanded);
    });

    menu.addEventListener("click", (event) => {
      if (!header.classList.contains("is-wide") && event.target.closest("a")) {
        if (typeof menu.hidePopover === "function" && menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      }
    });

    updateLayout();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateLayout);
    }
    window.addEventListener("load", updateLayout);

    if ("ResizeObserver" in window) {
      let measureFrame = 0;
      const ro = new ResizeObserver((entries) => {
        const entry = entries.find((item) => item.target === header);
        const width = entry ? entry.contentRect.width : header.clientWidth;
        const isWide = header.classList.contains("is-wide");

        if (isWide || width !== lastHeaderWidth) {
          cancelAnimationFrame(measureFrame);
          measureFrame = requestAnimationFrame(() => {
            updateLayout();
          });
        }
        lastHeaderWidth = width;
      });

      ro.observe(header);
      ro.observe(menu);
    } else {
      window.addEventListener("resize", updateLayout);
    }
  }

  /* ------------------------------------------------------------------------
     4. Scrollspy Active Navigation
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll("#site-menu .nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!navLinks.length || !sections.length) return;

    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("target-current", isMatch);
        link.setAttribute("aria-current", isMatch ? "true" : "false");
      });
    };

    const syncByPosition = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const headerOffset = 120;

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveLink(sections[sections.length - 1].id);
        return;
      }

      let currentId = sections[0].id;
      for (const section of sections) {
        if (section.offsetTop - headerOffset <= scrollY) {
          currentId = section.id;
        }
      }
      setActiveLink(currentId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", syncByPosition, { passive: true });
    window.addEventListener("hashchange", syncByPosition, { passive: true });
    syncByPosition();
  }

  /* ------------------------------------------------------------------------
     5. Hero Profile Image Graceful Handling & Typing Role Animation
     ------------------------------------------------------------------------ */
  function checkProfileImage() {
    const profileImg = document.getElementById("hero-profile-img");
    const awaitingBox = document.getElementById("portrait-awaiting");
    if (!profileImg || !awaitingBox) return;

    const showFallback = () => {
      profileImg.hidden = true;
      awaitingBox.hidden = false;
    };

    const showPhoto = () => {
      profileImg.hidden = false;
      awaitingBox.hidden = true;
    };

    profileImg.addEventListener("error", showFallback);
    profileImg.addEventListener("load", () => {
      if (profileImg.naturalWidth > 0) showPhoto();
      else showFallback();
    });

    if (profileImg.complete) {
      if (profileImg.naturalWidth === 0) showFallback();
      else showPhoto();
    }
  }

  function initHeroVisuals() {
    checkProfileImage();
    window.addEventListener("load", checkProfileImage);

    const typedEl = document.getElementById("typed-role");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!typedEl || reducedMotion) return;

    const fullText = "Python Developer | Software Developer | AI/ML Enthusiast";
    let index = 0;
    typedEl.textContent = "";

    const step = () => {
      index += 1;
      typedEl.textContent = fullText.slice(0, index);
      if (index < fullText.length) {
        setTimeout(step, 34);
      }
    };

    setTimeout(step, 260);
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (Intersection Observer)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (!items.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Code Editor Tabs & Copy Button
     ------------------------------------------------------------------------ */
  function initCodeEditor() {
    const tabs = Array.from(document.querySelectorAll("[data-editor-tab]"));
    const panels = Array.from(document.querySelectorAll(".code-panel"));
    const copyBtn = document.getElementById("copy-code-btn");
    if (!tabs.length || !panels.length) return;

    const activateTab = (tab) => {
      const targetId = tab.getAttribute("aria-controls");
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        const show = panel.id === targetId;
        panel.classList.toggle("is-active", show);
        panel.hidden = !show;
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const dir = event.key === "ArrowRight" ? 1 : -1;
          const nextIndex = (index + dir + tabs.length) % tabs.length;
          tabs[nextIndex].focus();
          activateTab(tabs[nextIndex]);
        }
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const activePanel = panels.find((p) => !p.hidden);
        if (!activePanel) return;
        const rawLines = Array.from(activePanel.querySelectorAll(".code-line")).map((line) => {
          const clone = line.cloneNode(true);
          clone.querySelectorAll(".ln, .cursor").forEach((el) => el.remove());
          return clone.textContent;
        });
        const text = rawLines.join("\n").trim();
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "Copied";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1800);
        } catch (err) {
          showToast("Copy unavailable in this browser context.");
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Project Filtering & Interactive Detail Modal
     ------------------------------------------------------------------------ */
  function initProjects() {
    const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
    const projectCards = Array.from(document.querySelectorAll(".project-card"));

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        projectCards.forEach((card) => {
          const categories = (card.dataset.category || "").split(/\s+/);
          const visible = filter === "all" || categories.includes(filter);
          card.hidden = !visible;
          if (visible) {
            card.classList.add("is-visible");
          }
        });
      });
    });

    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const doneBtn = document.getElementById("modal-done-btn");
    const detailBtns = Array.from(document.querySelectorAll(".project-detail-btn"));
    if (!modal || !detailBtns.length) return;

    const modalDomain = document.getElementById("modal-domain");
    const modalTitle = document.getElementById("modal-title");
    const modalImage = document.getElementById("modal-image");
    const modalDesc = document.getElementById("modal-description");
    const modalHighlights = document.getElementById("modal-highlights");
    const modalTech = document.getElementById("modal-tech");
    const modalRepoLink = document.getElementById("modal-repo-link");

    detailBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const data = PROJECT_DETAILS[btn.dataset.project];
        if (!data) return;

        modalDomain.textContent = data.domain;
        modalTitle.textContent = data.title;
        if (modalImage) {
          modalImage.src = data.imageSrc;
          modalImage.alt = data.imageAlt;
        }
        modalDesc.textContent = data.description;

        modalHighlights.innerHTML = "";
        data.highlights.forEach((point) => {
          const li = document.createElement("li");
          li.textContent = point;
          modalHighlights.appendChild(li);
        });

        modalTech.innerHTML = "";
        data.tech.forEach((tag) => {
          const li = document.createElement("li");
          li.textContent = tag;
          modalTech.appendChild(li);
        });

        modalRepoLink.href = data.repoHref;
        if (typeof modal.showModal === "function") {
          modal.showModal();
        }
      });
    });

    const closeModal = () => {
      if (modal.open) modal.close();
    };

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (doneBtn) doneBtn.addEventListener("click", closeModal);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutsideDialog = (event) => {
        const rect = modal.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      modal.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutsideDialog(event);
      });
      modal.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutsideDialog(event)) {
          closeModal();
        }
        pressedOutside = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Editable Placeholder Link Guard
     ------------------------------------------------------------------------ */
  function initPlaceholderLinks() {
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[data-placeholder-link]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.includes("your-github-username") || href.includes("your-linkedin-profile")) {
        event.preventDefault();
        showToast(
          "Editable placeholder URL: update 'your-github-username' or 'your-linkedin-profile' in index.html & script.js before deploying."
        );
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Contact Form Accessible Validation & Static Submission Handling
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    if (!form || !statusBox) return;

    const announcer = document.createElement("div");
    announcer.setAttribute("aria-live", "polite");
    announcer.classList.add("visually-hidden");
    document.body.append(announcer);

    let announceTimer = null;
    let announcedField = null;
    let hasAttemptedSubmit = false;
    const flagged = new WeakSet();
    const announced = new WeakSet();
    const dirtyState = new WeakMap();
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) {
        el.setAttribute("aria-describedby", ids.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
    };

    const spokenText = (node) => {
      const copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy
        .querySelectorAll('[role="img"][aria-label]')
        .forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
      return copy.textContent.replace(/\s+/g, " ").trim();
    };

    const announceError = (el) => {
      const errorEl = document.getElementById(el.dataset.error);
      if (!errorEl) return;
      const labelEl = el.labels && el.labels[0];
      const prefix = labelEl ? `${spokenText(labelEl)}: ` : "";
      clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = prefix + spokenText(errorEl);
      }, 450);
    };

    const isFieldInvalid = (el) => {
      if (supportsUserInvalid && !hasAttemptedSubmit) {
        return el.matches(":user-invalid");
      }
      const state = dirtyState.get(el);
      return Boolean((hasAttemptedSubmit || (state && state.hasBlurred)) && !el.validity.valid);
    };

    const syncAria = (el, shouldAnnounce = false) => {
      if (!el.matches || !el.matches("input, textarea")) return;
      const invalid = isFieldInvalid(el);

      if (!supportsUserInvalid || hasAttemptedSubmit) {
        const state = dirtyState.get(el);
        if (hasAttemptedSubmit || (state && state.hasBlurred)) {
          el.classList.toggle("user-invalid-fallback", !el.validity.valid);
          el.classList.toggle("user-valid-fallback", el.validity.valid);
        } else {
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        }
      }

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = "";
        }
      }
    };

    const fields = Array.from(form.querySelectorAll("input, textarea"));
    fields.forEach((el) => syncAria(el));

    form.addEventListener(
      "blur",
      (event) => {
        const el = event.target;
        if (!el.matches("input, textarea")) return;
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        syncAria(el, true);
      },
      true
    );

    form.addEventListener("input", (event) => {
      const el = event.target;
      if (!el.matches("input, textarea")) return;
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(el, state);
      if (el.hasAttribute("aria-invalid")) {
        syncAria(el, false);
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      hasAttemptedSubmit = true;
      statusBox.hidden = true;
      statusBox.classList.remove("is-error");

      let firstInvalid = null;
      fields.forEach((el) => {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        if (!el.validity.valid && !firstInvalid) {
          firstInvalid = el;
        }
        announced.add(el);
        syncAria(el, false);
      });

      if (firstInvalid) {
        firstInvalid.focus();
        statusBox.textContent = "Please complete all required fields accurately before sending.";
        statusBox.classList.add("is-error");
        statusBox.hidden = false;
        return;
      }

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();

      if (PORTFOLIO_CONFIG.formspreeEndpoint) {
        try {
          if (submitBtn) submitBtn.disabled = true;
          const response = await fetch(PORTFOLIO_CONFIG.formspreeEndpoint, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, subject, message })
          });

          if (response.ok) {
            hasAttemptedSubmit = false;
            form.reset();
            fields.forEach((el) => {
              dirtyState.delete(el);
              el.classList.remove("user-invalid-fallback", "user-valid-fallback");
              syncAria(el, false);
            });
            statusBox.textContent = "Your message was sent successfully via Formspree.";
            statusBox.hidden = false;
          } else {
            throw new Error("Form service returned an error.");
          }
        } catch (err) {
          statusBox.textContent =
            "Could not reach the form service. Please email saipoojitha0725@gmail.com directly.";
          statusBox.classList.add("is-error");
          statusBox.hidden = false;
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      const mailtoHref = `mailto:${PORTFOLIO_CONFIG.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

      statusBox.textContent =
        "Opening your email client to send this message to saipoojitha0725@gmail.com. If your browser does not launch a mail app, please email saipoojitha0725@gmail.com directly.";
      statusBox.hidden = false;
      window.location.href = mailtoHref;
    });
  }

  /* ------------------------------------------------------------------------
     11. Utilities: Copy Email, Resume Toast & Dynamic Footer Year
     ------------------------------------------------------------------------ */
  function initUtilities() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contactEmail);
          copyEmailBtn.textContent = "Copied";
          showToast(`Copied ${PORTFOLIO_CONFIG.contactEmail} to clipboard.`);
          setTimeout(() => {
            copyEmailBtn.textContent = "Copy";
          }, 2000);
        } catch (err) {
          showToast(`Email: ${PORTFOLIO_CONFIG.contactEmail}`);
        }
      });
    }

    ["download-resume-btn", "nav-download-cv"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          showToast("Downloading Dasari_Sai_Poojitha_Resume.pdf...");
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initScrollChrome();
    initAdaptiveNavbar();
    initScrollSpy();
    initHeroVisuals();
    initScrollReveal();
    initCodeEditor();
    initProjects();
    initPlaceholderLinks();
    initContactForm();
    initUtilities();
  });
})();
