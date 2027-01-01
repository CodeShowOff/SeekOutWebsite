(() => {
  const siteConfig = window.SEEKOUT_SITE_CONFIG || {};
  const serverOrigin = String(siteConfig.serverOrigin || "https://helpnearby.app").replace(/\/+$/, "");
  const contactEmail = String(siteConfig.contactEmail || "mail.helpnearby@gmail.com").trim();
  const androidApkUrl = String(siteConfig.androidApkUrl || "").trim();
  const iosAppUrl = String(siteConfig.iosAppUrl || "").trim();

  document.querySelectorAll('[data-legal-link="privacy"]').forEach((el) => {
    el.setAttribute("href", `${serverOrigin}/privacy`);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll('[data-legal-link="terms"]').forEach((el) => {
    el.setAttribute("href", `${serverOrigin}/terms`);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const contactLink = document.getElementById("contactEmailLink");
  if (contactLink) {
    contactLink.textContent = contactEmail;
    contactLink.setAttribute("href", `mailto:${contactEmail}`);
  }

  // Mobile drawer
  const navBurger = document.getElementById("navBurger");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !navBurger) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    navBurger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (navBurger && mobileDrawer) {
    navBurger.addEventListener("click", () => setDrawerOpen(true));
    drawerClose?.addEventListener("click", () => setDrawerOpen(false));
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) setDrawerOpen(false);
    });
    mobileDrawer.querySelectorAll("[data-drawer-link]").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760 && mobileDrawer.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  // Download CTAs & Early Access Modal
  const androidBtn = document.getElementById("androidDownloadBtn");
  const iosBtn = document.getElementById("iosDownloadBtn");
  const modal = document.getElementById("earlyAccessModal");
  const modalPlatformTag = document.getElementById("modalPlatformTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalEmailText = document.getElementById("modalEmailText");
  const modalMailtoBtn = document.getElementById("modalMailtoBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  const openModal = (platform) => {
    if (!modal) return;
    const subject = encodeURIComponent(`SeekOut ${platform} Early Access`);
    const body = encodeURIComponent(`Hi SeekOut team,\n\nI'd like to join Early Access for ${platform}.\n`);
    if (modalPlatformTag) modalPlatformTag.textContent = `${platform} · Early Access`;
    if (modalTitle) modalTitle.textContent = `Get SeekOut for ${platform}`;
    if (modalDesc) {
      modalDesc.textContent = `Our public ${platform} release link is opening soon. Email us below for the latest build invite.`;
    }
    if (modalEmailText) modalEmailText.textContent = contactEmail;
    if (modalMailtoBtn) {
      modalMailtoBtn.setAttribute("href", `mailto:${contactEmail}?subject=${subject}&body=${body}`);
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modalCloseBtn")?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-android-download-link]").forEach((el) => {
    if (androidApkUrl && el.tagName === "A") {
      el.setAttribute("href", androidApkUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  androidBtn?.addEventListener("click", (e) => {
    if (androidBtn.tagName === "A") {
      const href = (androidBtn.getAttribute("href") || "").trim();
      if (!androidApkUrl && (!href || href === "#")) {
        e.preventDefault();
        openModal("Android");
      }
      return;
    }
    if (androidApkUrl) window.open(androidApkUrl, "_blank", "noopener,noreferrer");
    else openModal("Android");
  });

  iosBtn?.addEventListener("click", () => {
    if (iosAppUrl) window.open(iosAppUrl, "_blank", "noopener,noreferrer");
    else openModal("iOS");
  });

  document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
  document.getElementById("modalDismissBtn")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      copyEmailBtn.textContent = "Copied";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 1800);
    } catch {
      copyEmailBtn.textContent = contactEmail;
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal?.classList.contains("is-open")) closeModal();
      if (mobileDrawer?.classList.contains("is-open")) setDrawerOpen(false);
    }
  });
})();
