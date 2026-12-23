/**
 * WORKORA Official Startup Website — Interactive Logic
 * - Exact logo & founder photo slot detection (no fake/recreated logos)
 * - Editable config hydration (email, website URL, social links, form endpoint)
 * - Sticky header & active section tracking
 * - Accessible mobile navigation drawer
 * - Interactive 6-step workflow walkthrough (with play/pause & keyboard support)
 * - AI Employees category filter (All / Initial Logistics / Future Concepts)
 * - Scroll reveal animations (respects prefers-reduced-motion)
 * - Validated contact enquiry form (real endpoint fetch, NO fake success state)
 */
(function () {
  "use strict";

  const config = window.WORKORA_CONFIG || {};

  /* ==================== 1. LOGO & FOUNDER PHOTO DETECTION ==================== */
  function initAssetSlots() {
    const logoSlots = document.querySelectorAll("[data-logo-slot]");
    logoSlots.forEach((slot) => {
      const img = slot.querySelector("[data-brand-logo]");
      if (!img) return;

      if (config.brand && config.brand.logoPath) {
        img.src = config.brand.logoPath;
      }

      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          slot.classList.add("has-logo");
        }
      };

      const markMissing = () => {
        slot.classList.remove("has-logo");
      };

      img.addEventListener("load", markLoaded);
      img.addEventListener("error", markMissing);

      if (img.complete) {
        img.naturalWidth > 0 ? markLoaded() : markMissing();
      }
    });

    const founderPhotos = document.querySelectorAll("[data-founder-photo]");
    founderPhotos.forEach((img) => {
      const wrap = img.closest(".founder-card__photo-wrap");
      if (!wrap) return;

      const onLoad = () => {
        if (img.naturalWidth > 0) wrap.classList.add("has-photo");
      };
      const onError = () => {
        wrap.classList.remove("has-photo");
      };

      img.addEventListener("load", onLoad);
      img.addEventListener("error", onError);

      if (img.complete) {
        img.naturalWidth > 0 ? onLoad() : onError();
      }
    });
  }

  /* ==================== 2. CONFIG HYDRATION (CONTACT + SOCIAL) ==================== */
  function hydrateConfig() {
    const contact = config.contact || {};

    function applyField(elId, value, fallbackLabel, type) {
      const el = document.getElementById(elId);
      if (!el) return;

      if (value && typeof value === "string" && value.trim()) {
        const clean = value.trim();
        const link = document.createElement("a");
        link.className = "contact-link";
        if (type === "email") {
          link.href = "mailto:" + clean;
          link.textContent = clean;
        } else {
          link.href = clean.startsWith("http") ? clean : "https://" + clean;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = clean;
        }
        el.replaceWith(link);
      } else {
        el.textContent = fallbackLabel;
      }
    }

    applyField("contactEmailDisplay", contact.officialEmail, contact.officialEmailLabel || "[ADD OFFICIAL EMAIL]", "email");
    applyField("footerEmailDisplay", contact.officialEmail, contact.officialEmailLabel || "[ADD OFFICIAL EMAIL]", "email");
    applyField("contactWebsiteDisplay", contact.websiteUrl, contact.websiteUrlLabel || "[ADD WEBSITE URL]", "url");
    applyField("footerWebsiteDisplay", contact.websiteUrl, contact.websiteUrlLabel || "[ADD WEBSITE URL]", "url");

    // Populate social placeholders cleanly
    const socialWrap = document.getElementById("socialLinks");
    if (socialWrap && Array.isArray(config.social)) {
      socialWrap.innerHTML = "";
      config.social.forEach((item) => {
        if (item.url) {
          const a = document.createElement("a");
          a.href = item.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.className = "social-chip social-chip--live";
          a.textContent = item.label + " ↗";
          socialWrap.appendChild(a);
        } else {
          const span = document.createElement("span");
          span.className = "social-chip";
          span.title = item.placeholder || "Add URL in config.js";
          span.textContent = item.label + " (editable)";
          socialWrap.appendChild(span);
        }
      });
    }

    // Hydrate founder cards from config.js so founders can edit bios/skills in one place
    const founderCards = Array.from(document.querySelectorAll("#foundersGrid .founder-card"));
    if (founderCards.length && Array.isArray(config.founders)) {
      founderCards.forEach((card, idx) => {
        const data = config.founders[idx];
        if (!data) return;
        const nameEl = card.querySelector("h3");
        const roleEl = card.querySelector(".founder-card__role");
        const bioEl = card.querySelector(".founder-card__bio");
        const imgEl = card.querySelector("[data-founder-photo]");
        const skillsWrap = card.querySelector(".founder-card__skills");
        if (nameEl && data.name) nameEl.textContent = data.name;
        if (roleEl && data.role) roleEl.textContent = data.role.replace(/,\s*WORKORA$/i, "");
        if (imgEl && data.photoPath) imgEl.src = data.photoPath;
        if (bioEl) {
          if (data.bio && data.bio.trim()) {
            bioEl.textContent = data.bio.trim();
            bioEl.classList.remove("is-placeholder");
          } else if (data.bioPlaceholder) {
            bioEl.textContent = data.bioPlaceholder;
            bioEl.classList.add("is-placeholder");
          }
        }
        if (skillsWrap && Array.isArray(data.skills) && data.skills.length) {
          skillsWrap.innerHTML = "";
          data.skills.forEach((skill) => {
            const chip = document.createElement("span");
            chip.className = "skill-chip";
            chip.textContent = skill;
            skillsWrap.appendChild(chip);
          });
        }
      });
    }

    // Update form backend connection status if element exists
  }

  /* ==================== 3. STICKY HEADER & ACTIVE NAV ==================== */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const desktopLinks = Array.from(document.querySelectorAll(".nav-link"));
    const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));
    const allSectionLinks = [...desktopLinks, ...mobileLinks];
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer toggle
    if (menuToggle && mobileDrawer) {
      const setDrawer = (open) => {
        menuToggle.setAttribute("aria-expanded", String(open));
        mobileDrawer.hidden = !open;
        document.body.style.overflow = open ? "hidden" : "";
      };

      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setDrawer(!isOpen);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", () => setDrawer(false));
      });

      const mobileCta = mobileDrawer.querySelector(".mobile-nav-cta");
      if (mobileCta) {
        mobileCta.addEventListener("click", () => setDrawer(false));
      }

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileDrawer.hidden) {
          setDrawer(false);
          menuToggle.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 1240 && !mobileDrawer.hidden) {
          setDrawer(false);
        }
      });
    }

    // Active section highlight using IntersectionObserver
    if ("IntersectionObserver" in window && sections.length) {
      const setActive = (id) => {
        allSectionLinks.forEach((link) => {
          const matches = link.getAttribute("href") === "#" + id;
          link.classList.toggle("active", matches);
          if (matches) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActive(visible[0].target.id);
          }
        },
        {
          rootMargin: "-20% 0px -55% 0px",
          threshold: [0.05, 0.2, 0.5]
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ==================== 4. INTERACTIVE WORKFLOW DIAGRAM ==================== */
  function initWorkflow() {
    const steps = [
      {
        badge: "Step 1 — Intake",
        title: "Business Request",
        description: "A business or customer submits a request.",
        example:
          "A customer submits a shipment enquiry, or an operations team member logs a delivery update or billing question."
      },
      {
        badge: "Step 2 — Coordination",
        title: "AI Manager",
        description: "The AI Manager understands the request and identifies the relevant workflow.",
        example:
          "The AI Manager reviews the incoming request to decide whether it relates to shipment tracking, delivery status, billing, or customer service."
      },
      {
        badge: "Step 3 — Routing",
        title: "Task Assignment",
        description: "The request is assigned to the appropriate specialised AI Employee.",
        example:
          "Rather than leaving work in a single generic chat queue, the task is directed to the specialist role responsible for that operation."
      },
      {
        badge: "Step 4 — Execution",
        title: "AI Employee",
        description:
          "The selected AI Employee processes available information and performs supported task steps.",
        example:
          "For example, the Shipment Employee works through shipment information workflows using available business records."
      },
      {
        badge: "Step 5 — Output",
        title: "Result",
        description: "The platform prepares the response or task outcome.",
        example:
          "A structured update, response draft, or task status summary is returned with clear visibility into pending or completed steps."
      },
      {
        badge: "Step 6 — Oversight",
        title: "Human Approval",
        description: "Human approval is required when appropriate for sensitive actions.",
        example:
          "Before escalations, billing adjustments, or consequential commitments proceed, an authorised team member can review and approve."
      }
    ];

    const nodes = Array.from(document.querySelectorAll(".workflow-node"));
    const progressBar = document.getElementById("workflowProgressBar");
    const counter = document.getElementById("workflowStepCounter");
    const badge = document.getElementById("workflowDetailBadge");
    const title = document.getElementById("workflowDetailTitle");
    const desc = document.getElementById("workflowDetailDesc");
    const example = document.getElementById("workflowDetailExample");
    const playBtn = document.getElementById("workflowPlayBtn");
    const playIcon = document.getElementById("workflowPlayIcon");
    const playLabel = document.getElementById("workflowPlayLabel");
    const prevBtn = document.getElementById("workflowPrevBtn");
    const nextBtn = document.getElementById("workflowNextBtn");

    if (!nodes.length || !title) return;

    let current = 0;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isPlaying = !prefersReduced;
    let timerId = null;

    function renderStep(index) {
      current = (index + steps.length) % steps.length;
      const data = steps[current];

      nodes.forEach((node, idx) => {
        const active = idx === current;
        node.classList.toggle("is-active", active);
        node.setAttribute("aria-selected", String(active));
        node.setAttribute("tabindex", active ? "0" : "-1");
      });

      if (progressBar) {
        progressBar.style.width = ((current + 1) / steps.length) * 100 + "%";
      }
      if (counter) counter.textContent = "Step " + (current + 1) + " of " + steps.length;
      if (badge) badge.textContent = data.badge;
      if (title) title.textContent = data.title;
      if (desc) desc.textContent = data.description;
      if (example) example.textContent = data.example;
    }

    function stopAuto() {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (!isPlaying) return;
      timerId = window.setInterval(() => {
        renderStep(current + 1);
      }, 4200);
    }

    function updatePlayUi() {
      if (!playBtn) return;
      playBtn.setAttribute("aria-pressed", String(isPlaying));
      if (playIcon) playIcon.textContent = isPlaying ? "❚❚" : "▶";
      if (playLabel) playLabel.textContent = isPlaying ? "Pause Walkthrough" : "Play Walkthrough";
    }

    nodes.forEach((node, idx) => {
      node.addEventListener("click", () => {
        isPlaying = false;
        stopAuto();
        updatePlayUi();
        renderStep(idx);
      });

      node.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          const next = (idx + 1) % nodes.length;
          renderStep(next);
          nodes[next].focus();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = (idx - 1 + nodes.length) % nodes.length;
          renderStep(prev);
          nodes[prev].focus();
        }
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;
        updatePlayUi();
        if (isPlaying) {
          startAuto();
        } else {
          stopAuto();
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        isPlaying = false;
        stopAuto();
        updatePlayUi();
        renderStep(current - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        isPlaying = false;
        stopAuto();
        updatePlayUi();
        renderStep(current + 1);
      });
    }

    renderStep(0);
    updatePlayUi();
    startAuto();
  }

  /* ==================== 5. AI EMPLOYEES FILTER ==================== */
  function initEmployeeFilter() {
    const buttons = Array.from(document.querySelectorAll(".filter-btn"));
    const groups = Array.from(document.querySelectorAll(".employee-group"));
    if (!buttons.length || !groups.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((b) => b.classList.toggle("is-active", b === btn));

        groups.forEach((group) => {
          const groupKey = group.getAttribute("data-group");
          const show = filter === "all" || filter === groupKey;
          group.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ==================== 6. SCROLL REVEAL ==================== */
  function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!targets.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-reveal-delay");
            if (delay) {
              entry.target.style.transitionDelay = delay + "ms";
            }
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ==================== 7. CONTACT FORM (HONEST VALIDATION + REAL ENDPOINT) ==================== */
  function initContactForm() {
    const form = document.getElementById("enquiryForm");
    const feedback = document.getElementById("formFeedback");
    const submitBtn = document.getElementById("submitBtn");
    const submitBtnText = document.getElementById("submitBtnText");
    if (!form || !feedback) return;

    const fields = {
      fullName: document.getElementById("fullName"),
      emailAddress: document.getElementById("emailAddress"),
      organisation: document.getElementById("organisation"),
      enquiryType: document.getElementById("enquiryType"),
      message: document.getElementById("message")
    };

    const errors = {
      fullName: document.getElementById("fullNameError"),
      emailAddress: document.getElementById("emailAddressError"),
      organisation: document.getElementById("organisationError"),
      enquiryType: document.getElementById("enquiryTypeError"),
      message: document.getElementById("messageError")
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(key, msg) {
      const input = fields[key];
      const err = errors[key];
      if (!input || !err) return;
      err.textContent = msg || "";
      input.classList.toggle("is-invalid", Boolean(msg));
      input.setAttribute("aria-invalid", msg ? "true" : "false");
    }

    function validateField(key) {
      const val = (fields[key] && fields[key].value ? fields[key].value : "").trim();
      if (key === "fullName") {
        if (!val) return setFieldError(key, "Please enter your full name."), false;
        if (val.length < 2) return setFieldError(key, "Please enter at least 2 characters."), false;
      }
      if (key === "emailAddress") {
        if (!val) return setFieldError(key, "Please enter your email address."), false;
        if (!emailRegex.test(val)) return setFieldError(key, "Please enter a valid email address."), false;
      }
      if (key === "enquiryType") {
        if (!val) return setFieldError(key, "Please select an enquiry type."), false;
      }
      if (key === "message") {
        if (!val) return setFieldError(key, "Please write a brief message."), false;
        if (val.length < 10) return setFieldError(key, "Please provide at least 10 characters."), false;
      }
      setFieldError(key, "");
      return true;
    }

    Object.keys(fields).forEach((key) => {
      const input = fields[key];
      if (!input) return;
      input.addEventListener("blur", () => validateField(key));
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) validateField(key);
      });
    });

    function showFeedback(type, contentNode) {
      feedback.hidden = false;
      feedback.className = "form-feedback form-feedback--" + type;
      feedback.innerHTML = "";
      if (typeof contentNode === "string") {
        feedback.textContent = contentNode;
      } else {
        feedback.appendChild(contentNode);
      }
    }

    function buildSummaryText(payload) {
      return [
        "WORKORA Website Enquiry",
        "-----------------------",
        "Full Name: " + payload.fullName,
        "Email Address: " + payload.emailAddress,
        "Company / Organisation: " + (payload.organisation || "Not provided"),
        "Enquiry Type: " + payload.enquiryType,
        "",
        "Message:",
        payload.message
      ].join("\n");
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      feedback.hidden = true;

      const checks = ["fullName", "emailAddress", "enquiryType", "message"].map(validateField);
      if (checks.includes(false)) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        showFeedback("error", "Please correct the highlighted fields before submitting.");
        return;
      }

      const payload = {
        fullName: fields.fullName.value.trim(),
        emailAddress: fields.emailAddress.value.trim(),
        organisation: fields.organisation.value.trim(),
        enquiryType: fields.enquiryType.value,
        message: fields.message.value.trim(),
        submittedAt: new Date().toISOString(),
        source: "WORKORA Official Website"
      };

      const contact = config.contact || {};
      const endpoint = contact.contactFormEndpoint;

      // IMPORTANT: Never show a fake success state when no backend/email service is configured
      if (!endpoint) {
        const wrap = document.createElement("div");
        const heading = document.createElement("strong");
        heading.textContent = "Your enquiry is validated, but NOT sent yet.";
        const body = document.createElement("p");
        body.style.marginTop = "6px";
        body.textContent =
          "No live backend or email service is configured in config.js (contactFormEndpoint is currently null). We will not fake a submission. You can copy your enquiry below or connect a service like Formspree/Web3Forms/your backend API.";
        wrap.appendChild(heading);
        wrap.appendChild(body);

        const actions = document.createElement("div");
        actions.className = "feedback-actions";

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn--secondary btn--sm";
        copyBtn.textContent = "Copy Enquiry Summary";
        copyBtn.addEventListener("click", async () => {
          const text = buildSummaryText(payload);
          try {
            await navigator.clipboard.writeText(text);
            copyBtn.textContent = "Copied ✓";
          } catch (_err) {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
            copyBtn.textContent = "Copied ✓";
          }
        });
        actions.appendChild(copyBtn);

        if (contact.officialEmail) {
          const mailtoLink = document.createElement("a");
          mailtoLink.className = "btn btn--outline-light btn--sm";
          mailtoLink.href =
            "mailto:" +
            encodeURIComponent(contact.officialEmail) +
            "?subject=" +
            encodeURIComponent("WORKORA Enquiry — " + payload.enquiryType) +
            "&body=" +
            encodeURIComponent(buildSummaryText(payload));
          mailtoLink.textContent = "Open in Email App";
          actions.appendChild(mailtoLink);
        }

        wrap.appendChild(actions);
        showFeedback("warning", wrap);
        return;
      }

      // Real endpoint submission
      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnText) submitBtnText.textContent = "Sending...";

      try {
        const response = await fetch(endpoint, {
          method: contact.contactFormMethod || "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error("Server responded with status " + response.status);
        }

        showFeedback(
          "success",
          "Thank you! Your enquiry has been submitted successfully to WORKORA."
        );
        form.reset();
        Object.keys(fields).forEach((k) => setFieldError(k, ""));
      } catch (err) {
        showFeedback(
          "error",
          "Unable to send your enquiry right now (" +
            (err && err.message ? err.message : "network error") +
            "). Please try again or verify the configured endpoint in config.js."
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = "Send Enquiry";
      }
    });
  }

  /* ==================== BOOT ==================== */
  document.addEventListener("DOMContentLoaded", () => {
    initAssetSlots();
    hydrateConfig();
    initNavigation();
    initWorkflow();
    initEmployeeFilter();
    initScrollReveal();
    initContactForm();
  });
})();
