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

  /* ---------- 5. HERO NETWORK MAP ----------
     A live diagram of a hybrid estate, drawn on a <canvas>:
       · Users, endpoints and on-prem AD send traffic (red packets) into a
         conditional-access + MFA core.
       · Most of it is passed on to Microsoft 365, Azure or AWS; some is
         refused at the core (a white ring pulses out).
       · Defender guards the endpoints, and everything logs (grey dashed
         links) to Sentinel, the SIEM.
       · Wide screens add: internet traffic through a firewall / IDS-IPS
         that drops some of it, DNS/DHCP on the AD side, backups replicating
         to Azure, vulnerability scans probing endpoints and AWS, and the
         M365 services behind it. Every label is from the résumé.

     Why a canvas and not SVG + CSS animation: dozens of packets moving every
     frame is cheaper to paint on one canvas than as many DOM elements.

     Good-citizen rules it follows:
       · prefers-reduced-motion → one still frame, no animation
       · stops when the hero is scrolled off screen or the tab is hidden
       · decorative only (aria-hidden in the HTML); the facts are in the text
       · no libraries, no inline styles: it only sets the canvas's pixel size */
  const mapCanvas = document.querySelector(".hero__map");
  if (mapCanvas && mapCanvas.getContext) { startNetworkMap(mapCanvas); }

  function startNetworkMap(canvas) {
    const ctx = canvas.getContext("2d");
    const hero = canvas.parentElement;
    const textBox = hero.querySelector(".hero__text");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const TAU = Math.PI * 2;

    /* u, v = position inside the drawing area, 0 to 1.
       d    = parallax depth: how far it drifts with the pointer. */
    const nodes = {
      core:      { u: 0.44, v: 0.50, d: 0.3, label: "Conditional access · MFA" },
      users:     { u: 0.06, v: 0.30, d: 1.0, label: "Users" },
      endpoints: { u: 0.10, v: 0.78, d: 0.8, label: "Endpoints" },
      onprem:    { u: 0.28, v: 0.08, d: 0.7, label: "On‑prem AD" },
      defender:  { u: 0.28, v: 0.94, d: 0.9, label: "Defender" },
      m365:      { u: 0.78, v: 0.14, d: 0.8, label: "Microsoft 365" },
      azure:     { u: 0.95, v: 0.50, d: 1.0, label: "Azure" },
      aws:       { u: 0.80, v: 0.86, d: 0.7, label: "AWS" },
      sentinel:  { u: 0.60, v: 0.97, d: 0.6, label: "Sentinel SIEM" },
      /* wide screens only (wideOnly): the banner on phones has no room */
      internet:   { u: -0.05, v: 0.64, d: 1.2, label: "Internet", wideOnly: true },
      firewall:   { u: 0.17, v: 0.64, d: 0.6, label: "Firewall \u00b7 IDS/IPS", wideOnly: true },
      dns:        { u: 0.06, v: 0.04, d: 1.1, label: "DNS \u00b7 DHCP", wideOnly: true, sat: true },
      backup:     { u: 0.66, v: 0.39, d: 0.9, label: "Backup & DR", wideOnly: true, sat: true },
      vuln:       { u: 0.50, v: 0.79, d: 0.9, label: "Vulnerability scans", wideOnly: true, sat: true },
      /* satellites: services behind M365 and Azure */
      exchange:   { u: 0.58, v: -0.02, d: 1.1, label: "Exchange Online", wideOnly: true, sat: true },
      sharepoint: { u: 0.96, v: -0.04, d: 1.2, label: "SharePoint", wideOnly: true, sat: true },
      teams:      { u: 1.04, v: 0.26, d: 1.2, label: "Teams", wideOnly: true, sat: true },
      vdi:        { u: 1.04, v: 0.70, d: 1.1, label: "Azure VDI", wideOnly: true, sat: true }
    };
    const links = [
      ["users", "core", "access"], ["endpoints", "core", "access"], ["onprem", "core", "access"],
      ["core", "m365", "access"], ["core", "azure", "access"], ["core", "aws", "access"],
      ["defender", "endpoints", "guard"],
      ["m365", "sentinel", "log"], ["azure", "sentinel", "log"],
      ["aws", "sentinel", "log"], ["defender", "sentinel", "log"],
      ["m365", "exchange", "sat"], ["m365", "sharepoint", "sat"], ["m365", "teams", "sat"],
      ["azure", "vdi", "sat"],
      ["internet", "firewall", "access"], ["firewall", "core", "access"],
      ["onprem", "dns", "sat"], ["onprem", "backup", "sat"], ["backup", "azure", "sat"],
      ["vuln", "endpoints", "probe"], ["vuln", "aws", "probe"]
    ];
    const SPEED = { access: 155, guard: 110, log: 90, sat: 95, probe: 170 };   /* pixels per second */
    const COLOUR = { access: "255,0,0", guard: "255,255,255", log: "179,179,179",
                     sat: "255,255,255", probe: "255,255,255" };

    /* hidden on phones if either end is a wide-only node */
    function shown(link) { return wide || (!nodes[link[0]].wideOnly && !nodes[link[1]].wideOnly); }

    let W = 0, H = 0, dpr = 1, wide = false, coreR = 30;
    let grid = null;
    const packets = [];
    const pulses = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let spinAngle = 0, untilAccess = 0, untilLog = 0, untilInternet = 0,
        untilProbe = 0.6, untilBackup = 1, untilDns = 0.5;

    function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

    /* Fit the drawing to the canvas. On wide screens the CSS makes the canvas
       fill the hero behind the text, so the nodes go in the space to the
       right of the text; on phones the canvas is a banner, so they use it all. */
    function layout() {
      const box = canvas.getBoundingClientRect();
      W = box.width; H = box.height;
      if (!W || !H) { return; }
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      wide = window.getComputedStyle(canvas).position === "absolute";
      /* banner: at most 640px wide, centred, so tablets don't stretch it flat */
      const span = Math.min(W - 64, 640);
      let x0 = (W - span) / 2, x1 = x0 + span, y0 = 28, y1 = H - 44;
      if (wide && textBox) {
        const t = textBox.getBoundingClientRect();
        x0 = t.right - box.left + 72;
        x1 = Math.min(W - 120, x0 + 600);
        y0 = H * 0.14; y1 = H * 0.86;
      }
      Object.keys(nodes).forEach(function (key) {
        const n = nodes[key];
        n.bx = x0 + n.u * (x1 - x0);
        n.by = y0 + n.v * (y1 - y0);
        n.x = n.bx; n.y = n.by;
        n.flash = n.flash || 0;
      });
      coreR = Math.max(22, Math.min(40, (y1 - y0) * 0.075));
      buildGrid(Math.max(x1 - x0, y1 - y0));
    }

    /* The dotted background is drawn once into an off-screen canvas and
       copied each frame: far cheaper than thousands of dots every frame. */
    function buildGrid(reach) {
      grid = document.createElement("canvas");
      grid.width = canvas.width; grid.height = canvas.height;
      const g = grid.getContext("2d");
      g.scale(dpr, dpr);
      const step = 26, cx = nodes.core.bx, cy = nodes.core.by;
      for (let x = step / 2; x < W; x += step) {
        for (let y = step / 2; y < H; y += step) {
          const a = 0.24 * Math.max(0, 1 - Math.hypot(x - cx, y - cy) / (reach * 0.85));
          if (a < 0.015) { continue; }
          g.fillStyle = "rgba(255,255,255," + a.toFixed(3) + ")";
          g.fillRect(x, y, 1.25, 1.25);
        }
      }
    }

    function send(from, to, kind, t) {
      packets.push({ from: from, to: to, kind: kind, t: t || 0 });
    }

    /* Start with traffic already moving, so the first frame looks alive */
    function seed() {
      packets.length = 0;
      links.forEach(function (link, i) {
        if (!shown(link)) { return; }
      send(link[0], link[1], link[2], (i * 0.37) % 1);
      });
    }

    function arrive(p) {
      const node = nodes[p.to];
      node.flash = 1;
      if (wide && p.to === "m365" && Math.random() < 0.6) {
        send("m365", pick(["exchange", "sharepoint", "teams"]), "sat");
      }
      if (wide && p.to === "azure" && Math.random() < 0.4) { send("azure", "vdi", "sat"); }
      if (p.to === "backup") { send("backup", "azure", "sat"); return; }
      /* The firewall drops some inbound traffic: a small ring flashes */
      if (p.to === "firewall") {
        if (Math.random() < 0.3) { pulses.push({ node: node, life: 1, r0: 8, r1: 30 }); }
        else { send("firewall", "core", "access"); }
        return;
      }
      if (p.to !== "core") { return; }
      /* Some sign-ins are refused at the core: the ring pulses out */
      if (p.from !== "onprem" && Math.random() < 0.16) {
        pulses.push({ node: node, life: 1, r0: coreR * 1.2, r1: coreR * 2.8 });
        return;
      }
      send("core", p.from === "onprem" ? pick(["m365", "azure"]) : pick(["m365", "azure", "aws"]), "access");
    }

    function update(dt) {
      untilAccess -= dt; untilLog -= dt; untilInternet -= dt;
      untilProbe -= dt; untilBackup -= dt; untilDns -= dt;
      if (untilAccess <= 0) {
        untilAccess = 0.16 + Math.random() * 0.22;
        send(pick(["users", "users", "endpoints", "onprem"]), "core", "access");
      }
      if (untilLog <= 0) {
        untilLog = 0.26 + Math.random() * 0.34;
        send(pick(["m365", "azure", "aws", "defender", "core"]), "sentinel", "log");
      }
      if (Math.random() < dt * 0.9) { send("defender", "endpoints", "guard"); }
      if (wide) {
        if (untilInternet <= 0) {
          untilInternet = 0.35 + Math.random() * 0.4;
          send("internet", "firewall", "access");
        }
        if (untilProbe <= 0) {          /* a scan sweeps both targets at once */
          untilProbe = 0.9 + Math.random() * 0.8;
          send("vuln", "endpoints", "probe"); send("vuln", "aws", "probe");
        }
        if (untilBackup <= 0) {
          untilBackup = 1.2 + Math.random() * 1.0;
          send("onprem", "backup", "sat");
        }
        if (untilDns <= 0) {
          untilDns = 0.7 + Math.random() * 0.7;
          if (Math.random() < 0.5) { send("onprem", "dns", "sat"); } else { send("dns", "onprem", "sat"); }
        }
      }

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i], a = nodes[p.from], b = nodes[p.to];
        p.t += SPEED[p.kind] * dt / (Math.hypot(b.x - a.x, b.y - a.y) || 1);
        if (p.t >= 1) { packets.splice(i, 1); arrive(p); }
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].life -= dt * 1.1;
        if (pulses[i].life <= 0) { pulses.splice(i, 1); }
      }
      Object.keys(nodes).forEach(function (key) {
        nodes[key].flash = Math.max(0, nodes[key].flash - dt * 2.5);
      });
      spinAngle += dt * 0.35;
      /* ease toward the pointer rather than jumping to it */
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);
    }

    function drawCore(n) {
      const x = n.x, y = n.y, R = coreR;

      const glow = ctx.createRadialGradient(x, y, 0, x, y, R * 2.6);
      glow.addColorStop(0, "rgba(255,0,0," + (0.26 + n.flash * 0.14).toFixed(3) + ")");
      glow.addColorStop(1, "rgba(255,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, y, R * 2.6, 0, TAU); ctx.fill();

      ctx.save();
      ctx.translate(x, y);
      /* radar sweep */
      if (ctx.createConicGradient) {
        ctx.rotate(spinAngle * 1.8);
        const sweep = ctx.createConicGradient(0, 0, 0);
        sweep.addColorStop(0, "rgba(255,0,0,0.30)");
        sweep.addColorStop(0.16, "rgba(255,0,0,0)");
        sweep.addColorStop(1, "rgba(255,0,0,0)");
        ctx.fillStyle = sweep;
        ctx.beginPath(); ctx.arc(0, 0, R * 1.45, 0, TAU); ctx.fill();
        ctx.rotate(-spinAngle * 1.8);
      }
      /* slow dashed perimeter */
      ctx.rotate(spinAngle);
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = "rgba(255,0,0,0.8)";
      ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.45, 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      /* hexagon */
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 6 + i * Math.PI / 3;
        const px = x + Math.cos(a) * R, py = y + Math.sin(a) * R;
        if (i === 0) { ctx.moveTo(px, py); } else { ctx.lineTo(px, py); }
      }
      ctx.closePath();
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      /* padlock */
      const s = R / 30;
      ctx.strokeStyle = "#ff0000";
      ctx.lineWidth = 1.75;
      ctx.beginPath(); ctx.arc(x, y - 3 * s, 6 * s, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = "#ff0000";
      ctx.fillRect(x - 9 * s, y - 3 * s, 18 * s, 13 * s);
      ctx.fillStyle = "#000";
      ctx.fillRect(x - 1 * s, y + 1 * s, 2 * s, 5 * s);
    }

    function label(n, offset) {
      const size = n.sat ? 11 : (wide ? 12 : 11);
      ctx.font = (n.sat ? "500 " : "600 ") + size + "px Montserrat, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const half = ctx.measureText(n.label).width / 2;
      const lx = Math.min(W - half - 4, Math.max(half + 4, n.x));
      const ly = n.y + offset;
      /* a black backing so links never run through the words */
      ctx.fillStyle = "rgba(0,0,0,0.78)";
      ctx.fillRect(lx - half - 5, ly - 3, half * 2 + 10, size + 6);
      if (n.sat) {
        ctx.fillStyle = n.flash > 0.05 ? "rgba(255,255,255,0.9)" : "rgba(150,150,150,0.9)";
      } else {
        ctx.fillStyle = n.flash > 0.05 ? "rgba(255,255,255,0.95)" : "rgba(179,179,179,0.95)";
      }
      ctx.fillText(n.label, lx, ly);
    }

    function tag(text, a, b, t) {
      const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      ctx.font = "600 10px Montserrat, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const w = ctx.measureText(text).width + 10;
      ctx.fillStyle = "#000";
      ctx.fillRect(x - w / 2, y - 8, w, 16);
      ctx.strokeStyle = "rgba(255,0,0,0.8)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x - w / 2 + 0.5, y - 7.5, w - 1, 15);
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.fillText(text, x, y + 0.5);
    }

    /* The firewall: a small brick wall over its node */
    function drawFirewall(n) {
      const w = 22, h = 16, x = n.x - w / 2, y = n.y - h / 2;
      ctx.fillStyle = "#000";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = n.flash > 0.05 ? "rgba(255,255,255,0.95)" : "rgba(255,0,0,0.85)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      ctx.beginPath();
      ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
      ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h / 2);
      ctx.moveTo(x + w / 4, y + h / 2); ctx.lineTo(x + w / 4, y + h);
      ctx.moveTo(x + w * 3 / 4, y + h / 2); ctx.lineTo(x + w * 3 / 4, y + h);
      ctx.stroke();
    }

    function draw() {
      if (!W || !H) { return; }
      Object.keys(nodes).forEach(function (key) {
        const n = nodes[key];
        n.x = n.bx + pointer.x * 12 * n.d;
        n.y = n.by + pointer.y * 9 * n.d;
      });

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (grid) { ctx.drawImage(grid, 0, 0, W, H); }

      /* links */
      ctx.lineWidth = 1;
      links.forEach(function (link) {
        if (!shown(link)) { return; }
        const a = nodes[link[0]], b = nodes[link[1]];
        ctx.setLineDash(link[2] === "log" ? [3, 5] : link[2] === "probe" ? [2, 4] : []);
        ctx.strokeStyle = link[2] === "log" ? "rgba(255,255,255,0.14)"
                        : (link[2] === "sat" || link[2] === "probe") ? "rgba(255,255,255,0.12)"
                        : "rgba(255,255,255,0.24)";
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      });
      ctx.setLineDash([]);

      /* packets: a dot with a fading tail */
      packets.forEach(function (p) {
        const a = nodes[p.from], b = nodes[p.to];
        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
        const ux = dx / len, uy = dy / len;
        const x = a.x + dx * p.t, y = a.y + dy * p.t;
        const tail = Math.min(p.kind === "access" ? 22 : 10, len * p.t);
        const rgb = COLOUR[p.kind];
        const trail = ctx.createLinearGradient(x - ux * tail, y - uy * tail, x, y);
        trail.addColorStop(0, "rgba(" + rgb + ",0)");
        trail.addColorStop(1, "rgba(" + rgb + ",0.9)");
        ctx.strokeStyle = trail;
        ctx.lineWidth = p.kind === "access" ? 2 : 1.25;
        ctx.beginPath(); ctx.moveTo(x - ux * tail, y - uy * tail); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = "rgb(" + rgb + ")";
        ctx.beginPath(); ctx.arc(x, y, p.kind === "access" ? 2.4 : 1.6, 0, TAU); ctx.fill();
      });

      /* refused sign-ins: a white ring expanding off the core */
      pulses.forEach(function (pulse) {
        const r = pulse.r0 + (pulse.r1 - pulse.r0) * (1 - pulse.life);
        ctx.strokeStyle = "rgba(255,255,255," + (pulse.life * 0.6).toFixed(3) + ")";
        ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.arc(pulse.node.x, pulse.node.y, r, 0, TAU); ctx.stroke();
      });

      /* nodes */
      Object.keys(nodes).forEach(function (key) {
        const n = nodes[key];
        if (key === "core" || (n.wideOnly && !wide)) { return; }
        const size = n.sat ? 6 : 10;
        if (n.flash > 0.05) {
          ctx.fillStyle = "rgba(255,0,0," + (n.flash * 0.35).toFixed(3) + ")";
          ctx.beginPath(); ctx.arc(n.x, n.y, 12, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = "#000";
        ctx.fillRect(n.x - size / 2, n.y - size / 2, size, size);
        ctx.strokeStyle = n.flash > 0.05 ? "rgba(255,255,255,0.95)" : "rgba(160,160,160,0.9)";
        ctx.lineWidth = 1;
        ctx.strokeRect(n.x - size / 2 + 0.5, n.y - size / 2 + 0.5, size - 1, size - 1);
        label(n, n.sat ? 9 : key === "firewall" ? 15 : 12);
      });

      /* a DLP policy tag riding the link into Microsoft 365 */
      tag("DLP", nodes.core, nodes.m365, 0.55);
      if (wide) { drawFirewall(nodes.firewall); }

      drawCore(nodes.core);
      label(nodes.core, coreR * 1.45 + 10);
    }

    /* ---- the animation loop, and when it runs ---- */
    let running = false, onScreen = true, last = 0, frameId = 0;

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      update(dt);
      draw();
      frameId = window.requestAnimationFrame(frame);
    }
    function play() {
      if (running || motion.matches || !onScreen || document.hidden) { return; }
      running = true;
      last = performance.now();
      frameId = window.requestAnimationFrame(frame);
    }
    function pause() {
      running = false;
      window.cancelAnimationFrame(frameId);
    }

    hero.addEventListener("pointermove", function (event) {
      const box = hero.getBoundingClientRect();
      pointer.tx = ((event.clientX - box.left) / box.width - 0.5) * 2;
      pointer.ty = ((event.clientY - box.top) / box.height - 0.5) * 2;
    });
    hero.addEventListener("pointerleave", function () { pointer.tx = 0; pointer.ty = 0; });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        if (onScreen) { play(); } else { pause(); }
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { pause(); } else { play(); }
    });
    motion.addEventListener("change", function () {
      if (motion.matches) { pause(); seed(); draw(); } else { play(); }
    });
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { layout(); if (!running) { draw(); } }).observe(hero);
    }
    /* Labels use the brand font: redraw once it has loaded */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { if (!running) { draw(); } });
    }

    layout();
    seed();
    draw();
    play();
  }

  /* Why textContent and not innerHTML:
     innerHTML tells the browser "parse this as HTML and run it."
     textContent tells it "this is literal text."
     Using innerHTML with anything a user influenced is how XSS happens.
     Building the habit here, where the stakes are zero, is the point. */
});
