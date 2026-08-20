/* ==========================================================================
   VINÍCIUS ARAÚJO — Design & Comunicação Visual
   Portfólio — script.js
   ========================================================================== */

/* Link do currículo em PDF — troque aqui quando tiver o arquivo definitivo. */
const RESUME_URL = "#";

document.addEventListener("DOMContentLoaded", () => {
  const resumeLinks = document.querySelectorAll("[data-resume-link]");
  resumeLinks.forEach((el) => el.setAttribute("href", RESUME_URL));
});

/* ---------- Respeita quem desativou animações no sistema ---------- */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ---------- Menu mobile (hamburger) ---------- */
(function mobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("mainNavLinks");
  const nav = document.getElementById("mainNav");
  if (!toggle || !links) return;

  function close() {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));

  // Fechar ao clicar fora do nav
  document.addEventListener("click", (e) => {
    if (nav && !nav.contains(e.target) && links.classList.contains("open")) {
      close();
    }
  });

  // Fechar com tecla Escape
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("open")) {
      close();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) close();
  });
})();

/* ---------- Contato: sem EmailJS de terceiros — abre o cliente de e-mail
   do usuário com os dados já preenchidos (mailto:), sem credenciais falsas. ---------- */
(function contactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const CONTACT_EMAIL = "viniciusfg.araujo@gmail.com";

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim() || "Contato pelo portfólio";
    const message = form.message.value.trim();

    const body = `Nome: ${name}\nE-mail: ${email}\n\n${message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const status = form.querySelector(".sent");
    if (status) {
      status.style.display = "block";
      status.style.color = "var(--coral)";
      status.textContent = "Abrindo seu aplicativo de e-mail...";
    }

    window.location.href = mailto;
  });
})();

/* ---------- Navbar: destaque do link ativo + blur progressivo ---------- */
const navLinks = document.querySelectorAll(".navlinks a");
const sections = document.querySelectorAll("section[id]");
const mainNav = document.getElementById("mainNav");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((s) => {
    const rect = s.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) current = s.id;
  });
  navLinks.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current)
  );

  if (mainNav) {
    mainNav.classList.toggle("scrolled", window.scrollY > 60);
  }
});

/* ---------- Scroll reveal genérico ---------- */
const revealEls = document.querySelectorAll(".reveal");

function elementNearViewport(el, buffer = 60) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight - buffer && rect.bottom > 0;
}

function checkReveals() {
  revealEls.forEach((el) => {
    if (!el.classList.contains("is-visible") && elementNearViewport(el)) {
      el.classList.add("is-visible");
    }
  });
}

if (prefersReducedMotion) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  checkReveals();
  let revealTicking = false;
  window.addEventListener("scroll", () => {
    if (revealTicking) return;
    revealTicking = true;
    requestAnimationFrame(() => {
      checkReveals();
      revealTicking = false;
    });
  });
  window.addEventListener("resize", checkReveals);
}

/* ---------- Fade-in escalonado na seção de contato ---------- */
(function contactFadeIn() {
  const grid = document.querySelector(".contact-grid");
  if (!grid) return;
  if (prefersReducedMotion) {
    grid.classList.add("is-visible");
    return;
  }
  function check() {
    if (!grid.classList.contains("is-visible") && elementNearViewport(grid)) {
      grid.classList.add("is-visible");
    }
  }
  check();
  window.addEventListener("scroll", check);
  window.addEventListener("resize", check);
})();

/* ---------- Animação progressiva das barras de habilidades ---------- */
(function skillMeterAnimation() {
  const rows = document.querySelectorAll(".skill-row");
  if (!rows.length) return;

  if (!prefersReducedMotion) {
    rows.forEach((row) => {
      const fill = row.querySelector(".sk-meter-fill");
      if (fill) fill.style.width = "0%";
    });
  }

  function triggerMeters() {
    rows.forEach((row) => {
      if (elementNearViewport(row, 40)) {
        const fill = row.querySelector(".sk-meter-fill");
        const level = row.dataset.level;
        if (fill && level && !fill.dataset.animated) {
          fill.dataset.animated = "true";
          requestAnimationFrame(() => {
            fill.style.width = level + "%";
          });
        }
      }
    });
  }

  if (prefersReducedMotion) {
    rows.forEach((row) => {
      const fill = row.querySelector(".sk-meter-fill");
      if (fill && row.dataset.level) fill.style.width = row.dataset.level + "%";
    });
  } else {
    window.addEventListener("scroll", triggerMeters);
    window.addEventListener("resize", triggerMeters);
    triggerMeters();
  }
})();

/* ---------- Parallax leve na composição da hero (apenas desktop) ---------- */
if (!prefersReducedMotion) {
  const parallaxTarget = document.querySelector(".status-card");
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (window.innerWidth <= 900) {
      if (parallaxTarget) parallaxTarget.style.transform = "";
      return;
    }
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (parallaxTarget && window.innerWidth > 900) {
        const offset = window.scrollY;
        const shift = Math.min(offset * 0.12, 60);
        parallaxTarget.style.transform = `translateY(${shift}px)`;
      }
      ticking = false;
    });
  });
}

/* ---------- Partículas flutuantes (ambiente sutil, sitewide) ---------- */
(function floatingParticles() {
  const canvas = document.getElementById("particlesCanvas");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  const isMobile = window.matchMedia("(max-width: 700px)").matches;
  const COUNT = isMobile ? 22 : 46;

  let width, height, particles, raf, running = false;

  function makeParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.6,
      speed: Math.random() * 0.25 + 0.08,
      drift: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.4 + 0.25,
    };
  }

  function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = Array.from({ length: COUNT }, makeParticle);
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.y -= p.speed;
      p.x += p.drift;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(47, 158, 65, ${p.alpha})`;
      ctx.fill();
    });
    if (running) raf = requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  init();
  start();

  window.addEventListener("resize", init);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
})();

/* ---------- Scroll progress bar ---------- */
(function scrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = scrolled + "%";
  });
})();

/* ---------- Efeito de revelação (decodificação sutil) no título da hero ---------- */
function scrambleText(el, duration = 700) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);

  nodes.forEach((node) => {
    const original = node.textContent;
    const len = original.length;
    const totalFrames = Math.round(duration / 30);
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * len);
      let out = "";
      for (let i = 0; i < len; i++) {
        out +=
          original[i] === " " || i < revealCount
            ? original[i]
            : chars[Math.floor(Math.random() * chars.length)];
      }
      node.textContent = out;
      if (frame >= totalFrames) {
        node.textContent = original;
        clearInterval(interval);
      }
    }, 30);
  });
}

(function runHeroReveal() {
  const heroH1 = document.querySelector(".hero h1");
  if (!heroH1 || prefersReducedMotion) return;
  window.addEventListener("load", () => scrambleText(heroH1, 700));
})();

/* ---------- Botões magnéticos + ripple ---------- */
(function magneticButtons() {
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  document.querySelectorAll(".btn.fill, .btn.ghost").forEach((btn) => {
    if (hasFinePointer && !prefersReducedMotion) {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.3}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    }

    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.6;
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });
})();

/* ---------- Hover 3D tilt nos cards de projeto ---------- */
(function tiltCards() {
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (!hasFinePointer || prefersReducedMotion) return;

  document.querySelectorAll(".tilt-card").forEach((card) => {
    if (!card.querySelector(".tilt-glow")) {
      const glow = document.createElement("div");
      glow.className = "tilt-glow";
      card.appendChild(glow);
    }

    const maxTilt = 6;

    card.addEventListener("mousemove", (e) => {
      if (e.buttons === 1) return;

      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0) scale(1.012)`;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });

    card.addEventListener("mousedown", () => {
      card.style.transform = "";
    });
  });
})();

/* ---------- Filtro interativo de projetos por categoria ---------- */
(function projectFilter() {
  const chips = document.querySelectorAll(".filter-chip");
  const items = document.querySelectorAll("#projGrid .proj-item");
  const empty = document.getElementById("filterEmpty");
  if (!chips.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const filter = chip.dataset.filter;

      let visibleCount = 0;
      items.forEach((item) => {
        const match = filter === "ALL" || item.dataset.tag === filter;
        item.classList.toggle("filtered-out", !match);
        if (match) visibleCount++;
      });

      if (empty) empty.style.display = visibleCount === 0 ? "block" : "none";
    });
  });
})();

/* ---------- Visualizador Interativo Lightbox / Galeria de Projetos ---------- */
(function projectLightbox() {
  const modal = document.getElementById("projLightbox");
  if (!modal) return;

  const backdrop = document.getElementById("lightboxBackdrop");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  const imgEl = document.getElementById("lightboxImg");
  const tagEl = document.getElementById("lightboxTag");
  const toolsEl = document.getElementById("lightboxTools");
  const titleEl = document.getElementById("lightboxTitle");
  const descEl = document.getElementById("lightboxDesc");
  const gallerySection = document.getElementById("lightboxGallerySection");
  const galleryCountEl = document.getElementById("lightboxGalleryCount");
  const thumbsContainer = document.getElementById("lightboxThumbs");

  const projectCards = Array.from(document.querySelectorAll("#projGrid .proj-item"));
  if (!projectCards.length) return;

  // Monta a base de dados dos projetos a partir dos cards
  const projects = projectCards.map((card, idx) => {
    const rawGallery = card.dataset.lightboxGallery || "";
    const gallery = rawGallery
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      index: idx,
      element: card,
      title: card.dataset.lightboxTitle || card.querySelector("h3")?.textContent || "Projeto",
      category: card.dataset.lightboxCategory || card.querySelector(".proj-tag")?.textContent || "DESIGN",
      tools: card.dataset.lightboxTools || card.querySelector(".tags")?.textContent || "",
      desc: card.dataset.lightboxDesc || card.querySelector("p")?.textContent || "",
      gallery: gallery.length ? gallery : [card.querySelector(".proj-img")?.getAttribute("src") || ""],
    };
  });

  let currentProjIdx = 0;
  let currentImgIdx = 0;

  function updateView(animate = true) {
    const currentProj = projects[currentProjIdx];
    if (!currentProj) return;

    const currentImgSrc = currentProj.gallery[currentImgIdx] || currentProj.gallery[0];

    if (animate) {
      imgEl.classList.add("fade");
      setTimeout(() => {
        imgEl.src = currentImgSrc;
        imgEl.alt = `${currentProj.title} - Imagem ${currentImgIdx + 1}`;
        imgEl.classList.remove("fade");
      }, 120);
    } else {
      imgEl.src = currentImgSrc;
      imgEl.alt = `${currentProj.title} - Imagem ${currentImgIdx + 1}`;
    }

    tagEl.textContent = currentProj.category;
    toolsEl.textContent = currentProj.tools;
    titleEl.textContent = currentProj.title;
    descEl.textContent = currentProj.desc;

    // Gerencia a galeria de miniaturas
    if (currentProj.gallery.length > 1) {
      gallerySection.style.display = "block";
      galleryCountEl.textContent = `${currentImgIdx + 1} de ${currentProj.gallery.length}`;
      thumbsContainer.innerHTML = "";

      currentProj.gallery.forEach((src, imgIdx) => {
        const thumbBtn = document.createElement("button");
        thumbBtn.className = `lightbox-thumb-btn ${imgIdx === currentImgIdx ? "active" : ""}`;
        thumbBtn.setAttribute("aria-label", `Visualizar imagem ${imgIdx + 1}`);
        thumbBtn.innerHTML = `<img src="${src}" alt="Miniatura ${imgIdx + 1}" loading="lazy" />`;

        thumbBtn.addEventListener("click", () => {
          if (currentImgIdx !== imgIdx) {
            currentImgIdx = imgIdx;
            updateView(true);
          }
        });

        thumbsContainer.appendChild(thumbBtn);
      });
    } else {
      gallerySection.style.display = "none";
      thumbsContainer.innerHTML = "";
    }

    // Se só tem uma imagem no projeto e apenas 1 projeto, ajusta navegação
    const totalImgsInProj = currentProj.gallery.length;
    const canNavigate = totalImgsInProj > 1 || projects.length > 1;
    prevBtn.classList.toggle("hidden", !canNavigate);
    nextBtn.classList.toggle("hidden", !canNavigate);
  }

  function openModal(projIdx, imgIdx = 0) {
    currentProjIdx = projIdx;
    currentImgIdx = imgIdx;
    updateView(false);

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function nextImage() {
    const currentProj = projects[currentProjIdx];
    if (!currentProj) return;

    if (currentImgIdx < currentProj.gallery.length - 1) {
      currentImgIdx++;
    } else {
      // Avança para o próximo projeto
      currentProjIdx = (currentProjIdx + 1) % projects.length;
      currentImgIdx = 0;
    }
    updateView(true);
  }

  function prevImage() {
    const currentProj = projects[currentProjIdx];
    if (!currentProj) return;

    if (currentImgIdx > 0) {
      currentImgIdx--;
    } else {
      // Volta para o projeto anterior na última imagem
      currentProjIdx = (currentProjIdx - 1 + projects.length) % projects.length;
      currentImgIdx = projects[currentProjIdx].gallery.length - 1;
    }
    updateView(true);
  }

  // Event listeners para abrir o modal a partir dos cards
  projectCards.forEach((card, idx) => {
    const cover = card.querySelector(".proj-cover");
    const viewBtn = card.querySelector(".proj-btn-view");

    if (cover) {
      cover.addEventListener("click", () => openModal(idx, 0));
      cover.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(idx, 0);
        }
      });
    }

    if (viewBtn) {
      viewBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(idx, 0);
      });
    }
  });

  // Controles do Lightbox
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);
  if (nextBtn) nextBtn.addEventListener("click", nextImage);
  if (prevBtn) prevBtn.addEventListener("click", prevImage);

  // Navegação por teclado (Esc, ←, →)
  window.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;

    if (e.key === "Escape") {
      closeModal();
    } else if (e.key === "ArrowRight") {
      nextImage();
    } else if (e.key === "ArrowLeft") {
      prevImage();
    }
  });

  // Gestos Touch (Swipe para Mobile e Tablet)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;

  const mediaContainer = document.querySelector(".lightbox-media-container");
  if (mediaContainer) {
    mediaContainer.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
      }
    }, { passive: true });

    mediaContainer.addEventListener("touchend", (e) => {
      if (e.changedTouches.length === 1) {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        const diffX = touchEndX - touchStartX;
        const diffY = touchEndY - touchStartY;
        const timeDiff = Date.now() - touchStartTime;

        // Se o gesto foi um swipe horizontal rápido
        if (timeDiff < 500 && Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
          if (diffX < 0) {
            nextImage(); // Deslizou para a esquerda -> Próxima
          } else {
            prevImage(); // Deslizou para a direita -> Anterior
          }
        }
      }
    }, { passive: true });
  }
})();
