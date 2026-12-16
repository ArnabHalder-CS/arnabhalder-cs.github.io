(function () {
  "use strict";

  // 1. Top Scroll Laser Bar
  var laser = document.getElementById("scroll-laser");
  window.addEventListener("scroll", function () {
    if (!laser) return;
    var doc = document.documentElement;
    var max = (doc.scrollHeight - doc.clientHeight) || 1;
    laser.style.width = Math.min(100, Math.round((window.scrollY / max) * 100)) + "%";
  }, { passive: true });

  // 2. Spotlight Hover Glow across cards
  document.querySelectorAll(".glow-card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });
  });

  // 3. Ambient Cyber Mesh Background Canvas
  var canvas = document.getElementById("cyber-mesh-canvas");
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !prefersReduced) {
    var ctx = canvas.getContext("2d");
    var nodes = [];
    var W = 0, H = 0;
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    for (var i = 0; i < 42; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42
      });
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = a.x - b.x, dy = a.y - b.y;
          var dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.strokeStyle = "rgba(244, 63, 94," + (0.14 * (1 - dist / 135)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // 4. Interactive Cyber Terminal
  var termOut = document.getElementById("term-output");
  var termIn = document.getElementById("term-input");
  var COMMANDS = {
    help: "Commands: whoami | projects | thm | certs | journey | skills | contact | clear",
    whoami: "Arnab Raju Halder — Second Year B.Sc. IT @ Elphinstone College, Mumbai | Cybersecurity & Gen AI @ IT Vedant.\nCreator of BE A MASTERMIND (ROCK BANK LAB 2.0) & Night Hunter. TryHackMe Top 30%.",
    projects: "1) BE A MASTERMIND — ROCK BANK LAB 2.0 (20 OWASP Labs, PostgreSQL, WAF, QR/HMAC Certs)\n2) Night Hunter (6 Security Engines, 100% Precision, 0.00% FPR, <3s 65k port sweep)\n3) Digital Footprint Analyzer (OSINT Username & IP/ASN profiler)\n4) College Campus LAN Network (Cisco OSPF/DHCP multi-tier topology)",
    thm: "TryHackMe @ArnabCS (Top 30%): Splunk Exploring SPL (13K+ LinkedIn impressions), Advent of Cyber 2025 (Race Conditions), Mr. Robot CTF Badge, Guided Pentest: Web, Vulnversity, Blue.",
    certs: "IT Vedant Ethical Hacking (ITV6af591a5430eb) | Networking & OS (ITV6aa8f07553e13) | Python for Cyber Security (ITV6ace169f6fe3d) | Simplilearn C (8760564) | Udemy C++.",
    journey: "2023 Divine Providence High School -> 2023-25 HSC Science (Elphinstone) -> 2025-28 B.Sc. IT + IT Vedant Cybersecurity & Gen AI -> 2026 Ventix Global Internship + Night Hunter + BE A MASTERMIND 2.0.",
    skills: "SOC/SIEM, VAPT, Kali Linux, Burp Suite, Metasploit, Nmap, Nessus, Nikto, Hydra, Wireshark, Python, Flask, JavaScript, C/C++, PostgreSQL, OSPF/TCP-IP.",
    contact: "LinkedIn: linkedin.com/in/arnabhalder04\nGitHub: github.com/ArnabHalder-CS\nEmail: halderarnab827@gmail.com | beamastermind.l4b@gmail.com"
  };

  function runCommand(raw) {
    if (!termOut) return;
    var cmd = (raw || "").trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      termOut.innerHTML = "";
      return;
    }
    var p = document.createElement("div");
    p.className = "term-line";
    p.innerHTML = '<span class="term-prompt">arnab@cyberrange:~$</span> ' + cmd.replace(/</g, "&lt;");
    termOut.appendChild(p);

    var r = document.createElement("div");
    r.className = "term-line " + (COMMANDS[cmd] ? "term-acc" : "term-warn");
    r.textContent = COMMANDS[cmd] || ("Unknown command: " + cmd + ". Type 'help'.");
    termOut.appendChild(r);
    termOut.scrollTop = termOut.scrollHeight;
  }

  document.querySelectorAll("[data-term-cmd]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      runCommand(btn.getAttribute("data-term-cmd"));
    });
  });

  if (termIn) {
    termIn.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        runCommand(termIn.value);
        termIn.value = "";
      }
    });
  }

  // 5. Timeline Filter
  document.querySelectorAll("[data-tfilter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-tfilter");
      document.querySelectorAll("[data-tfilter]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      document.querySelectorAll(".t-item").forEach(function (item) {
        item.hidden = (target !== "all" && item.getAttribute("data-cat") !== target);
      });
    });
  });

  // 6. Flagship Project Switcher
  document.querySelectorAll("[data-proj-tab]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var id = tab.getAttribute("data-proj-tab");
      document.querySelectorAll("[data-proj-tab]").forEach(function (t) { t.classList.toggle("is-active", t === tab); });
      document.querySelectorAll("[data-proj-pane]").forEach(function (pane) {
        pane.classList.toggle("is-active", pane.getAttribute("data-proj-pane") === id);
      });
    });
  });

  // 7. 30-Skill Arsenal Filter
  document.querySelectorAll("[data-sfilter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-sfilter");
      document.querySelectorAll("[data-sfilter]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      document.querySelectorAll(".skill-pill").forEach(function (pill) {
        pill.hidden = (cat !== "all" && pill.getAttribute("data-scat") !== cat);
      });
    });
  });

  // 8. Scroll Reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // 9. Copy Email helper
  var copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      var email = copyEmailBtn.getAttribute("data-email") || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          var prev = copyEmailBtn.textContent;
          copyEmailBtn.textContent = "Copied: " + email;
          setTimeout(function () { copyEmailBtn.textContent = prev; }, 1600);
        });
      }
    });
  }
})();
