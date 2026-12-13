/* ============================================================
   DOMINIQUE GOWENS — PORTFOLIO SITE
   Vanilla JavaScript. No library, no build step.

   "use strict" turns on stricter error checking — typos that would
   silently create global variables become visible errors instead.
   ============================================================ */
"use strict";

/* Wait until the HTML is parsed before touching it.
   Without this, the script may run before the elements exist. */
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. MOBILE NAV TOGGLE ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const menu   = document.querySelector(".nav__menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("is-open");
      /* Keep the accessibility attribute in sync with what's on screen.
         Screen readers announce this; a visual-only toggle excludes people. */
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    /* Close the menu after tapping a link, or it covers the section you jumped to */
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    /* Escape closes it — standard behaviour people expect */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- 2. ACTIVE SECTION IN THE NAV ----------
     The nav link for the section being read gets aria-current="location":
     screen readers announce it, and the CSS underlines it in red, so both
     audiences get the same "you are here".

     IntersectionObserver asks the browser to report when a section crosses
     a thin band near the top of the viewport. It's far cheaper than
     listening to every scroll event. */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav__menu a[href^='#']");

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        const target = "#" + entry.target.id;
        navLinks.forEach(function (link) {
          if (link.getAttribute("href") === target) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-35% 0px -60% 0px" });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- 3. FOOTER YEAR ----------
     Set from the clock so the copyright never goes stale. */
  const year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ---------- 4. CONTACT FORM ----------
     Submits in the background so the visitor stays on the page
     instead of being bounced to the form provider's thank-you screen.

     NOTE: validation here is a COURTESY, not a security control.
     Anyone can bypass browser-side checks. The real validation happens
     on the form provider's server. See Security Standard.           */
  const form = document.querySelector(".form");
  const note = document.querySelector(".form__note");

  if (form && note) {
    form.addEventListener("submit", async function (event) {
      const endpoint = form.getAttribute("action");

      /* Guard: the endpoint placeholder hasn't been replaced yet */
      if (!endpoint || endpoint === "FORM_ENDPOINT") {
        event.preventDefault();
        setNote("Contact form isn't wired up yet — endpoint still to be configured.", "error");
        return;
      }

      event.preventDefault();

      const button = form.querySelector("button[type='submit']");
      const originalLabel = button.textContent;
      button.disabled = true;
      button.textContent = "Sending…";
      setNote("", "");

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          form.reset();
          setNote("Thanks — message sent. I'll get back to you.", "ok");
        } else {
          setNote("Something went wrong sending that. Please try again.", "error");
        }
      } catch (error) {
        /* Network failure, offline, DNS — a separate case from a server error,
           and the visitor deserves to know which happened. */
        setNote("Couldn't reach the server. Check your connection and try again.", "error");
      } finally {
        button.disabled = false;
        button.textContent = originalLabel;
      }
    });
  }

  function setNote(message, state) {
    note.textContent = message;              /* textContent, never innerHTML — see below */
    if (state) {
      note.setAttribute("data-state", state);
    } else {
      note.removeAttribute("data-state");
    }
  }

  /* Why textContent and not innerHTML:
     innerHTML tells the browser "parse this as HTML and run it."
     textContent tells it "this is literal text."
     Using innerHTML with anything a user influenced is how XSS happens.
     Building the habit here, where the stakes are zero, is the point. */
});
