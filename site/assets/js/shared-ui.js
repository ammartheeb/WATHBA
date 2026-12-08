const WATHBA_SHARED_PHONE =
  window.WATHBA_CONFIG?.whatsappNumber || "962791752349";
const WATHBA_SHARED_TRANSLATIONS = {
  en: {
    navHome: "Home",
    navProducts: "Products",
    navAcademy: "Academy",
    navAbout: "About",
    navContact: "Contact",
    navFaq: "FAQ",
    whatsappLabel: "Chat with us",
    whatsappMessage: "Hello WATHBA, I want to ask about calisthenics equipment",
    footerText:
      "Premium calisthenics equipment for home, outdoor, and professional training setups. Browse, choose, and order directly through WhatsApp.",
    pagesTitle: "Pages",
    equipmentTitle: "Equipment",
    contactTitle: "Contact",
    orderWhatsapp: "Order via WhatsApp",
    footerLocation: "Amman, Jordan",
    footerPhone: "WhatsApp: +962 79 175 2349",
    footerNote: "Orders and custom equipment requests are handled directly through WhatsApp.",
    copyright: "© 2026 WATHBA. ALL RIGHTS RESERVED.",
    pullUp: "Pull-up Bar",
    parallettes: "Parallettes",
    dipBars: "Parallel Bars",
    rings: "Rings"
  },

  ar: {
    navHome: "الرئيسية",
    navProducts: "المنتجات",
    navAcademy: "الأكاديمية",
    navAbout: "من نحن",
    navContact: "تواصل معنا",
    navFaq: "الأسئلة الشائعة",
    whatsappLabel: "راسلنا",
    whatsappMessage: "مرحبا WATHBA، أريد الاستفسار عن معدات الكاليستنكس",
    footerText:
      "معدات كاليسثنكس ممتازة للبيت، الخارج، والمساحات التدريبية الاحترافية. تصفح المنتجات واطلب مباشرة عبر واتساب.",
    pagesTitle: "الصفحات",
    equipmentTitle: "المعدات",
    contactTitle: "التواصل",
    orderWhatsapp: "اطلب عبر واتساب",
    footerLocation: "عمّان، الأردن",
    footerPhone: "واتساب: +962 79 175 2349",
    footerNote: "الطلبات والتجهيزات المخصصة تتم مباشرة عبر واتساب.",
    copyright: "© 2026 WATHBA. جميع الحقوق محفوظة.",
    pullUp: "عقلة",
    parallettes: "باراليتس",
    dipBars: "متوازي حديد",
    rings: "حلقات جمباز"
  }
};

// WhatsApp glyph from Simple Icons (CC0), used by every WhatsApp button on the site.
const WATHBA_WA_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;

const WATHBA_MENU_FALLBACK_PRODUCTS = [
  {
    id: "wall-pull-up-bar",
    ar: "عقلة حائط",
    en: "Wall Pull-up Bar",
    image: "assets/images/products/wall-pull-up-bar/1.webp"
  },
  {
    id: "monkey-bars",
    ar: "مونكي بارز",
    en: "Monkey Bars",
    image: "assets/images/products/monkey-bars/1.webp"
  },
  {
    id: "steel-wood-parallettes",
    ar: "باراليتس حديد بمقبض خشب",
    en: "Steel Parallettes with Wooden Grip",
    image: "assets/images/products/steel-wood-parallettes/1.webp"
  },
  {
    id: "full-wooden-parallettes",
    ar: "باراليتس خشب كامل",
    en: "Full Wooden Parallettes",
    image: "assets/images/products/full-wooden-parallettes/1.webp"
  },
  {
    id: "freestanding-parallel-bars-small",
    ar: "متوازي حديد صغير",
    en: "Small Freestanding Parallel Bars",
    image: "assets/images/products/freestanding-parallel-bars-small/1.webp"
  },
  {
    id: "freestanding-parallel-bars-large",
    ar: "متوازي حديد كبير",
    en: "Large Freestanding Parallel Bars",
    image: "assets/images/products/freestanding-parallel-bars-large/1.webp"
  },
  {
    id: "wall-mounted-dip-bars",
    ar: "ديب بار حائط",
    en: "Wall Dip Bars",
    image: "assets/images/products/wall-mounted-dip-bars/1.webp"
  },
  {
    id: "gymnastic-rings",
    ar: "حلقات جمباز",
    en: "Gymnastic Rings",
    image: "assets/images/products/gymnastic-rings/1.webp"
  },
  {
    id: "resistance-bands",
    ar: "حبال مقاومة",
    en: "Resistance Bands",
    image: "assets/images/products/resistance-bands/1.webp"
  },
  {
    id: "hand-gripper",
    ar: "هاند جريبر",
    en: "Hand Gripper",
    image: "assets/images/products/hand-gripper/1.webp"
  },
  {
    id: "grip-tape",
    ar: "جريب تيب",
    en: "Grip Tape",
    image: "assets/images/products/grip-tape/1.webp"
  },
  {
    id: "jump-rope",
    ar: "حبل قفز",
    en: "Jump Rope",
    image: "assets/images/products/jump-rope/1.webp"
  },
  {
    id: "multi-rig",
    ar: "جهاز كاليسثنكس متعدد",
    en: "Calisthenics Multi Rig",
    image: "assets/images/products/multi-rig/1.webp"
  },
  {
    id: "custom-orders",
    ar: "طلب تصنيع مخصص",
    en: "Custom Order",
    image: "assets/images/products/custom-orders/1.webp"
  }
];

function wathbaGetMenuProducts() {
  const sourceProducts =
    window.WATHBA_PRODUCTS ||
    (typeof products !== "undefined" && Array.isArray(products) ? products : null);

  if (Array.isArray(sourceProducts) && sourceProducts.length) {
    return sourceProducts.map((product) => ({
      id: product.id,
      ar: product.name?.ar || product.name?.en || product.id,
      en: product.name?.en || product.name?.ar || product.id,
      images: product.cardImage ? [product.cardImage] : product.images,
      image: product.cardImage?.src || product.image || "assets/images/products/wall-pull-up-bar/1.webp"
    }));
  }

  return WATHBA_MENU_FALLBACK_PRODUCTS;
}

function wathbaMenuProductName(item) {
  return wathbaGetLang() === "ar" ? item.ar : item.en;
}

function wathbaProductUrl(id) {
  return typeof getProductPageUrl === "function"
    ? getProductPageUrl(id, wathbaGetLang())
    : `product.html?id=${encodeURIComponent(id)}`;
}

function wathbaFormatSharedPhone() {
  const phone = WATHBA_SHARED_PHONE;
  return `+${phone.slice(0, 3)} ${phone.slice(3, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}`;
}

function wathbaGetSocials() {
  return window.WATHBA_CONFIG?.socials || {};
}

function wathbaRenderSocialLinks() {
  const socials = wathbaGetSocials();

  const items = [
    socials.instagram,
    socials.tiktok,
    socials.facebook
  ].filter((item) => item && item.url);

  if (!items.length) return "";

  return `
    <div class="wathba-footer-socials" aria-label="WATHBA social links">
      ${items.map((item) => `
        <a
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="wathba-footer-social-link"
          aria-label="${item.label}"
          title="${item.handle || item.label}"
        >
          ${item.label}
        </a>
      `).join("")}
    </div>
  `;
}

function wathbaRenderMobileMenuSocialLinks() {
  const socials = wathbaGetSocials();

  const items = [
    socials.instagram,
    socials.tiktok,
    socials.facebook
  ].filter((item) => item && item.url);

  const lang = wathbaGetLang();

  return `
    <div class="wathba-mobile-menu-socials">
      <a
        href="${wathbaWhatsappUrl(wathbaT("whatsappMessage"))}"
        target="_blank"
        rel="noopener noreferrer"
        class="wathba-mobile-social-link wathba-social-whatsapp"
        aria-label="WhatsApp"
      >
        ${WATHBA_WA_SVG}WhatsApp
      </a>

      ${items.map((item) => `
        <a
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="wathba-mobile-social-link"
          data-social="${(item.label || "").toLowerCase()}"
          aria-label="${item.label}"
        >
          ${item.label}
        </a>
      `).join("")}
    </div>
  `;
}

const WATHBA_MENU_GROUPS = window.WathbaStructure.categories;

function wathbaMenuGroupLabel(group) {
  return wathbaGetLang() === "ar" ? group.ar : group.en;
}

function wathbaFindMenuProductById(id) {
  return wathbaGetMenuProducts().find((product) => product.id === id);
}

function wathbaGetLang() {
  return document.documentElement.lang === "en" ? "en" : "ar";
}

function wathbaAcademyUrl() {
  return wathbaGetLang() === "en" ? "academy-en.html" : "academy.html";
}

function wathbaT(key) {
  const lang = wathbaGetLang();
  return WATHBA_SHARED_TRANSLATIONS[lang][key] || WATHBA_SHARED_TRANSLATIONS.en[key] || key;
}

function wathbaWhatsappUrl(message) {
  return `https://wa.me/${WATHBA_SHARED_PHONE}?text=${encodeURIComponent(message)}`;
}

function wathbaEnsureSharedShell() {
  if (!document.querySelector(".wathba-top-tools")) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      `
        <div class="wathba-top-tools">
          <a class="wathba-lang-btn" data-wathba-language-switch href="${window.WathbaLanguage.opposite(window.location, wathbaGetLang() === 'ar' ? 'en' : 'ar')}" aria-label="Switch language">AR</a>
          <button class="wathba-menu-toggle" type="button" aria-label="Open menu" aria-controls="wathbaMobileMenu" aria-expanded="false">
            <span class="material-symbols-outlined" aria-hidden="true">menu</span>
          </button>
        </div>
      `
    );
  }

  if (!document.getElementById("wathbaMobileMenu")) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      `<div class="wathba-mobile-menu" id="wathbaMobileMenu" inert aria-hidden="true"></div>`
    );
  }

  if (!document.getElementById("sharedWhatsApp")) {
    document.body.insertAdjacentHTML("beforeend", `<div id="sharedWhatsApp"></div>`);
  }
}

function wathbaSyncLanguageLink() {
  const link = document.querySelector('.wathba-lang-btn');
  if (link) link.href = window.WathbaLanguage.opposite(window.location, wathbaGetLang() === 'ar' ? 'en' : 'ar');
}

function wathbaApplyLanguage(lang) {
  if (lang !== wathbaGetLang()) {
    window.location.assign(window.WathbaLanguage.opposite(window.location, lang));
    return;
  }
  localStorage.setItem("wathbaLang", lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  if (document.body) {
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
  }
  document.documentElement.dataset.wathbaLang = lang;

  const langButton = document.querySelector(".wathba-lang-btn");
  if (langButton) {
    langButton.textContent = lang === "ar" ? "EN" : "AR";
    langButton.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    wathbaSyncLanguageLink();
    langButton.hreflang = lang === "ar" ? "en" : "ar";
    langButton.lang = lang === "ar" ? "en" : "ar";
  }

  wathbaRenderMobileMenu();
  wathbaRenderWhatsappWidget();
  wathbaRenderFooter();
  wathbaRenderDesktopMegaMenu();
  wathbaTranslateDesktopNav();
  wathbaNormalizeLinks();
  wathbaSetActiveLinks();
  wathbaNormalizeLogo();
  wathbaUpdateMenuButton();
  wathbaReleaseUi();

  document.dispatchEvent(
    new CustomEvent("wathba:langchange", {
      detail: { lang }
    })
  );
}

function wathbaRenderMobileMenu() {
  const menu = document.getElementById("wathbaMobileMenu");
  if (!menu) return;

  const lang = wathbaGetLang();

  menu.innerHTML = `
    <div class="wathba-mobile-menu-head">
      <a href="index.html" data-page="index">${wathbaT("navHome")}</a>
      <a href="products.html" data-page="products">${wathbaT("navProducts")}</a>
      <a href="${wathbaAcademyUrl()}" data-page="academy">${wathbaT("navAcademy")}</a>
      <a href="about.html" data-page="about">${wathbaT("navAbout")}</a>
      <a href="faq.html" data-page="faq">${wathbaT("navFaq")}</a>
      <a href="contact.html" data-page="contact">${wathbaT("navContact")}</a>
    </div>

    <div class="wathba-mobile-products-block">
      <div class="wathba-mobile-products-title">
        ${lang === "ar" ? "تصفح حسب التصنيف" : "Shop by Category"}
      </div>

      <div class="wathba-mobile-category-list">
        <a href="products.html" class="wathba-mobile-category-pill">
          ${lang === "ar" ? "كل المعدات" : "All Equipment"}
        </a>

        ${WATHBA_MENU_GROUPS.map((group) => {
    const groupProducts = group.ids
      .map((id) => wathbaFindMenuProductById(id))
      .filter(Boolean);

    if (!groupProducts.length) return "";

    return `
            <div class="wathba-mobile-category-card" data-wathba-cat="${group.key}">
              <a href="${window.WathbaStructure.categoryUrl(group.key, lang)}" class="wathba-mobile-category-pill">
                <span>${wathbaMenuGroupLabel(group)}</span>${lang === "ar" && group.en ? `<span class="wathba-pill-dash" aria-hidden="true">—</span><span class="wathba-pill-en" lang="en" dir="ltr">${group.en}</span>` : ""}
              </a>

              <div class="wathba-mobile-category-products">
                ${groupProducts.map((item) => `
                  <a href="${wathbaProductUrl(item.id)}" class="wathba-mobile-mini-product">
                    <span class="wathba-mobile-mini-thumb">
                      <img
                        src="${item.image}"
                        alt="${getProductImageAlt(item, lang)}"
                        ${getProductImageAttributes(item)}
                        onerror="this.style.display='none'; this.parentElement.classList.add('wathba-mobile-thumb-empty');"
                      />
                    </span>
                    <span>${wathbaMenuProductName(item)}</span>
                  </a>
                `).join("")}
              </div>
            </div>
          `;
  }).join("")}
      </div>
    </div>

    <div class="wathba-mobile-menu-bottom">
  ${wathbaRenderMobileMenuSocialLinks()}
</div>
  `;
}

function wathbaRenderWhatsappWidget() {
  const host = document.getElementById("sharedWhatsApp");
  if (!host) return;

  host.innerHTML = `
    <div class="whatsapp-widget">
      <div class="whatsapp-label">${wathbaT("whatsappLabel")}</div>
      <a href="${wathbaWhatsappUrl(wathbaT("whatsappMessage"))}"
         class="whatsapp-float"
         target="_blank"
         rel="noopener noreferrer"
         aria-label="WhatsApp">
        <span class="whatsapp-pulse"></span>
        ${WATHBA_WA_SVG}
      </a>
    </div>
  `;
}

let wathbaMegaCloseTimer = null;

function wathbaPositionDesktopMegaMenu() {
  const megaMenu = document.getElementById("wathbaDesktopMegaMenu");
  const nav = document.querySelector("nav.fixed, header.fixed");

  if (!megaMenu) return;

  const navBottom = nav ? nav.getBoundingClientRect().bottom : 96;
  megaMenu.style.top = `${Math.max(0, navBottom - 1)}px`;
}

function wathbaOpenDesktopMegaMenu() {
  const megaMenu = document.getElementById("wathbaDesktopMegaMenu");
  if (!megaMenu) return;

  clearTimeout(wathbaMegaCloseTimer);
  wathbaPositionDesktopMegaMenu();
  megaMenu.classList.add("open");
}

function wathbaCloseDesktopMegaMenu(delay = 180) {
  const megaMenu = document.getElementById("wathbaDesktopMegaMenu");
  if (!megaMenu) return;

  clearTimeout(wathbaMegaCloseTimer);
  wathbaMegaCloseTimer = setTimeout(() => {
    megaMenu.classList.remove("open");
  }, delay);
}

function wathbaIsProductsNavLink(link) {
  if (!link) return false;
  if (link.dataset.wathbaLogo === "true") return false;
  if (link.classList.contains("wathba-logo")) return false;
  if (link.classList.contains("wathba-nav-logo")) return false;

  const rawHref = link.getAttribute("href") || "";
  const cleanHref = rawHref.split("?")[0].split("#")[0];

  return window.WathbaLanguage.baseFile(cleanHref) === "products.html";
}

function wathbaEnsureMegaMenuReady() {
  if (window.innerWidth <= 1024) return;

  if (!document.getElementById("wathbaDesktopMegaMenu")) {
    wathbaRenderDesktopMegaMenu();
  }

  wathbaBindDesktopMegaTriggers();
}

function wathbaBindDesktopMegaTriggers() {
  document.querySelectorAll("nav.fixed a, header.fixed a").forEach((link) => {
    if (!wathbaIsProductsNavLink(link)) return;

    link.classList.add("wathba-products-trigger");

    if (link.dataset.wathbaMegaBound === "true") return;
    link.dataset.wathbaMegaBound = "true";

    link.addEventListener("mouseenter", () => {
      wathbaEnsureMegaMenuReady();
      wathbaOpenDesktopMegaMenu();
    });

    link.addEventListener("focus", () => {
      wathbaEnsureMegaMenuReady();
      wathbaOpenDesktopMegaMenu();
    });

    link.addEventListener("mouseleave", () => wathbaCloseDesktopMegaMenu(220));
  });
}

function wathbaRenderDesktopMegaMenu() {
  const oldMega = document.getElementById("wathbaDesktopMegaMenu");

  if (window.innerWidth < 1024) {
    if (oldMega) oldMega.remove();
    return;
  }

  if (oldMega) oldMega.remove();

  const lang = wathbaGetLang();

  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div class="wathba-desktop-mega-menu" id="wathbaDesktopMegaMenu">
        <div class="wathba-mega-inner wathba-mega-inner-groups">
          <div class="wathba-mega-groups-top">
            <div>
              <span class="wathba-mega-title">${lang === "ar" ? "المنتجات" : "Equipment"}</span>
              <h2>${lang === "ar" ? "اختر حسب التصنيف" : "Shop by Category"}</h2>
            </div>

            <a href="products.html" class="wathba-mega-view-all">
              ${lang === "ar" ? "كل المعدات" : "All Equipment"}
            </a>
          </div>

          <div class="wathba-mega-category-grid">
            ${WATHBA_MENU_GROUPS.map((group) => {
      const groupProducts = group.ids
        .map((id) => wathbaFindMenuProductById(id))
        .filter(Boolean);

      if (!groupProducts.length) return "";

      return `
                <div class="wathba-mega-category-card" data-wathba-cat="${group.key}">
                  <a href="${window.WathbaStructure.categoryUrl(group.key, lang)}" class="wathba-mega-category-pill">
                    ${wathbaMenuGroupLabel(group)}
                  </a>

                  <div class="wathba-mega-category-products">
                    ${groupProducts.map((item) => `
                      <a href="${wathbaProductUrl(item.id)}" class="wathba-mega-mini-product">
                        <span class="wathba-mega-mini-thumb">
                          <img src="${item.image}" alt="${getProductImageAlt(item, lang)}" ${getProductImageAttributes(item)} />
                        </span>
                        <span>${wathbaMenuProductName(item)}</span>
                      </a>
                    `).join("")}
                  </div>
                </div>
              `;
    }).join("")}
          </div>

          <div class="wathba-mega-bottom">
            <a href="${wathbaWhatsappUrl(wathbaT("whatsappMessage"))}" target="_blank" rel="noopener noreferrer">
              ${lang === "ar" ? "مش عارف تختار؟ راسلنا واتساب" : "Need help choosing? Message us"}
            </a>
          </div>
        </div>
      </div>
    `
  );

  const megaMenu = document.getElementById("wathbaDesktopMegaMenu");

  megaMenu.addEventListener("mouseenter", wathbaOpenDesktopMegaMenu);
  megaMenu.addEventListener("mouseleave", () => wathbaCloseDesktopMegaMenu(180));

  wathbaBindDesktopMegaTriggers();
  wathbaPositionDesktopMegaMenu();

  if (!window.__wathbaMegaResizeBound) {
    window.__wathbaMegaResizeBound = true;
    window.addEventListener("resize", () => {
      wathbaRenderDesktopMegaMenu();
    });
  }
}

function wathbaRenderFooter() {
  const footerHost = document.getElementById("wathbaFooter");
  if (!footerHost) return;

  footerHost.innerHTML = `
    <footer class="wathba-site-footer">
      <div class="wathba-site-footer-grid">
        <div class="wathba-footer-brand">
          <p class="wathba-footer-logo">WATHBA</p>
          <p class="wathba-footer-text">${wathbaT("footerText")}</p>

          <a
            href="${wathbaWhatsappUrl(wathbaT("whatsappMessage"))}"
            target="_blank"
            rel="noopener noreferrer"
            class="wathba-footer-whatsapp"
          >
            <span class="wathba-footer-wa-svg">${WATHBA_WA_SVG}</span>
            ${wathbaT("orderWhatsapp")}
          </a>
        </div>

        <div class="wathba-footer-col">
          <h2 class="wathba-footer-title">${wathbaT("pagesTitle")}</h2>
          <ul class="wathba-footer-list">
            <li><a href="index.html">${wathbaT("navHome")}</a></li>
            <li><a href="products.html">${wathbaT("navProducts")}</a></li>
            <li><a href="${wathbaAcademyUrl()}">${wathbaT("navAcademy")}</a></li>
            <li><a href="about.html">${wathbaT("navAbout")}</a></li>
            <li><a href="faq.html">${wathbaT("navFaq")}</a></li>
            <li><a href="contact.html">${wathbaT("navContact")}</a></li>
          </ul>
        </div>

        <div class="wathba-footer-col">
          <h2 class="wathba-footer-title">${wathbaT("equipmentTitle")}</h2>
          <ul class="wathba-footer-list">
            <li><a href="${wathbaProductUrl("wall-pull-up-bar")}">${wathbaT("pullUp")}</a></li>
<li><a href="${wathbaProductUrl("steel-wood-parallettes")}">${wathbaT("parallettes")}</a></li>
<li><a href="${window.WathbaStructure.categoryUrl('parallel-bars', wathbaGetLang())}">${wathbaT("dipBars")}</a></li>
<li><a href="${wathbaProductUrl("gymnastic-rings")}">${wathbaT("rings")}</a></li>
          </ul>
        </div>

        <div class="wathba-footer-contact">
          <h2 class="wathba-footer-title">${wathbaT("contactTitle")}</h2>
          <p>${wathbaT("footerLocation")}</p>
          <p>${wathbaGetLang() === "ar" ? "واتساب: " : "WhatsApp: "}${wathbaFormatSharedPhone()}</p>
          <p>${wathbaT("footerNote")}</p>
          ${wathbaRenderSocialLinks()}
        </div>

        <div class="wathba-footer-bottom">
          <p>${wathbaT("copyright")}</p>
        </div>
      </div>
    </footer>
  `;
}
function wathbaTranslateDesktopNav() {
  const navMap = {
    "index.html": wathbaT("navHome"),
    "products.html": wathbaT("navProducts"),
    "academy.html": wathbaT("navAcademy"),
    "academy-en.html": wathbaT("navAcademy"),
    "about.html": wathbaT("navAbout"),
    "faq.html": wathbaT("navFaq"),
    "contact.html": wathbaT("navContact")
  };

  document.querySelectorAll("nav.fixed a, header.fixed a").forEach((link) => {
    if (link.dataset.wathbaLogo === "true") return;
    if (link.classList.contains("wathba-logo")) return;
    if (link.classList.contains("wathba-nav-logo")) return;

    const href = link.getAttribute("href") || "";
    const page = window.WathbaLanguage.baseFile(href.split(/[?#]/)[0]);

    if (navMap[page]) {
      link.textContent = navMap[page];
      if (page === "academy.html" || page === "academy-en.html") {
        link.href = wathbaAcademyUrl();
      }
    }
  });

  wathbaNormalizeLogo();
}
function wathbaSetActiveLinks() {
  const path = window.WathbaLanguage.baseFile(window.location.pathname.split("/").pop() || "index.html");
  let normalizedPath = path === "" ? "index.html" : path;

  /*
    صفحة تفاصيل المنتج product.html تعتبر من قسم المنتجات
    عشان يظل رابط المنتجات هو النشط.
  */
  if (normalizedPath === "product.html" || normalizedPath.startsWith("equipment-") || normalizedPath.startsWith("category-")) {
    normalizedPath = "products.html";
  }
  if (normalizedPath.startsWith("academy-")) {
    normalizedPath = wathbaAcademyUrl();
  }

  document.querySelectorAll("nav.fixed a, header.fixed a, .wathba-mobile-menu-head a").forEach((link) => {
    if (link.classList.contains("wathba-logo")) return;

    const href = link.getAttribute("href") || "";
    let linkPage = window.WathbaLanguage.baseFile(href.split(/[?#]/)[0]);

    const isActive = linkPage === window.WathbaLanguage.baseFile(normalizedPath);
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function wathbaNormalizeLogo() {
  document.querySelectorAll("[data-wathba-logo='true'], .wathba-nav-logo, .wathba-logo").forEach((logo) => {
    const insideNav = logo.closest("nav, header");

    if (!insideNav) return;

    logo.textContent = "WATHBA";
    logo.classList.add("wathba-logo", "wathba-nav-logo");
    logo.dataset.wathbaLogo = "true";

    if (logo.tagName.toLowerCase() === "a") {
      logo.setAttribute("href", window.WathbaLanguage.href("index.html", wathbaGetLang()));
    }
  });
}

function wathbaNormalizeLinks() {
  document.querySelectorAll('a[href]').forEach((link) => {
    if (link.hasAttribute('hreflang') || link.hasAttribute('data-wathba-language-switch')) return;
    link.setAttribute('href', window.WathbaLanguage.href(link.getAttribute('href'), wathbaGetLang()));
  });
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    const text = link.textContent.toLowerCase();

    if (
      text.includes("whatsapp") ||
      text.includes("order") ||
      text.includes("chat") ||
      text.includes("واتساب") ||
      text.includes("اطلب")
    ) {
      link.href = wathbaWhatsappUrl(wathbaT("whatsappMessage"));
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    if (
      text.includes("browse products") ||
      text.includes("explore products") ||
      text.includes("products") ||
      text.includes("المنتجات")
    ) {
      link.href = "products.html";
    }
  });

  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    if (link.dataset.wathbaLogo === "true") return;
    if (link.classList.contains("wathba-logo")) return;
    if (link.classList.contains("wathba-nav-logo")) return;
    const hasQuery = link.href.includes("?text=");
    if (!hasQuery) {
      link.href = wathbaWhatsappUrl(wathbaT("whatsappMessage"));
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
}

function wathbaUpdateMenuButton() {
  const button = document.querySelector(".wathba-menu-toggle");
  if (!button) return;
  const isOpen = document.getElementById("wathbaMobileMenu")?.classList.contains("open") || false;
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", wathbaGetLang() === "ar"
    ? (isOpen ? "إغلاق القائمة" : "فتح القائمة")
    : (isOpen ? "Close menu" : "Open menu"));
  const icon = button.querySelector(".material-symbols-outlined");
  if (icon) icon.textContent = isOpen ? "close" : "menu";
}

function wathbaSyncScrollLock() {
  const isOpen = document.body.classList.contains("wathba-mobile-menu-is-open") ||
    document.getElementById("wathbaCartDrawer")?.classList.contains("open");
  document.documentElement.classList.toggle("wathba-overlay-open", Boolean(isOpen));
}

function wathbaSetMobileMenuOpen(isOpen) {
  const menu = document.getElementById("wathbaMobileMenu");
  if (!menu) return;

  if (!isOpen && menu.contains(document.activeElement)) document.querySelector(".wathba-menu-toggle")?.focus();
  menu.toggleAttribute("inert", !isOpen);
  menu.setAttribute("aria-hidden", String(!isOpen));
  menu.classList.toggle("open", isOpen);
  document.body.classList.toggle("wathba-mobile-menu-is-open", isOpen);
  wathbaUpdateMenuButton();
  wathbaSyncScrollLock();
}

function wathbaBindEvents() {
  window.addEventListener('hashchange', wathbaSyncLanguageLink);
  window.addEventListener('popstate', wathbaSyncLanguageLink);
  document.addEventListener("click", (event) => {
    const langButton = event.target.closest(".wathba-lang-btn");
    const menuButton = event.target.closest(".wathba-menu-toggle");
    const mobileMenu = document.getElementById("wathbaMobileMenu");
    const mobileMenuLink = event.target.closest(".wathba-mobile-menu a");

    if (
      mobileMenu &&
      mobileMenu.classList.contains("open") &&
      !event.target.closest(".wathba-mobile-menu") &&
      !event.target.closest(".wathba-menu-toggle")
    ) {
      wathbaSetMobileMenuOpen(false);
    }

    if (langButton) {
      // A real link supports copying and opening the other language in a new tab.
      wathbaSyncLanguageLink();
      return;
    }

    if (menuButton) {
      if (mobileMenu) {
        wathbaSetMobileMenuOpen(!mobileMenu.classList.contains("open"));
      }
    }

    if (mobileMenuLink) {
      if (mobileMenu) {
        wathbaSetMobileMenuOpen(false);
      }
    }
  });

  document.addEventListener("pointerover", (event) => {
    if (window.innerWidth <= 1024) return;

    const productsLink = event.target.closest("nav.fixed a, header.fixed a");

    if (!wathbaIsProductsNavLink(productsLink)) return;

    wathbaEnsureMegaMenuReady();
    wathbaOpenDesktopMegaMenu();
  });

  document.addEventListener("focusin", (event) => {
    if (window.innerWidth <= 1024) return;

    const productsLink = event.target.closest("nav.fixed a, header.fixed a");

    if (!wathbaIsProductsNavLink(productsLink)) return;

    wathbaEnsureMegaMenuReady();
    wathbaOpenDesktopMegaMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const wasOpen = document.body.classList.contains("wathba-mobile-menu-is-open");
      wathbaSetMobileMenuOpen(false);
      wathbaCloseDesktopMegaMenu(0);
      if (wasOpen) document.querySelector(".wathba-menu-toggle")?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) wathbaSetMobileMenuOpen(false);
    else wathbaCloseDesktopMegaMenu(0);
  });
}

function wathbaReleaseUi() {
  document.documentElement.classList.remove("wathba-ui-loading");
  document.documentElement.classList.add("wathba-ui-ready");
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    wathbaEnsureSharedShell();
    wathbaNormalizeLogo();
    wathbaBindEvents();
    wathbaApplyLanguage(wathbaGetLang());
  } catch (error) {
    console.error("WATHBA UI failed:", error);
    wathbaReleaseUi();
  }
});

// Restore desktop triggers on back/forward cache visits without rebuilding the menu twice.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) wathbaEnsureMegaMenuReady();
});

/* WATHBA CART PATCH */
(function () {
  const CART_KEY = "wathbaCartItems";
  const PHONE = WATHBA_SHARED_PHONE;
  let cartNotesDraft = "";
  let cartReturnFocus = null;

  function lang() {
    return localStorage.getItem("wathbaLang") || "ar";
  }

  function txt(ar, en) {
    return lang() === "ar" ? ar : en;
  }

  function readCart() {
    try {
      const items = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(items) ? items.filter(item => item.id !== 'swiss-ladder') : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCount();
    renderCart();
  }

  function itemName(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[lang()] || value.en || value.ar || "";
  }

  function priceText(product) {
    if (typeof getProductPriceText === "function") {
      return getProductPriceText(product, lang());
    }

    if (product.price) return `${product.price} JOD`;

    return product.priceLabel?.[lang()] || txt("اسأل عن السعر", "Ask for price");
  }

  // Small product picture for a cart line: the same card image the menu shows (language twin included).
  function cartThumb(item) {
    const match = wathbaGetMenuProducts().find((product) => product.id === item.id);
    return match?.image ? {src: match.image, drawing: Boolean(match.images?.[0]?.drawing)} : null;
  }

  function cartCount() {
    return readCart().reduce((sum, item) => sum + Number(item.qty || 1), 0);
  }

  function updateCount() {
    document.querySelectorAll(".wathba-cart-count").forEach((badge) => {
      badge.textContent = cartCount();
    });
  }
  function showCartAddFeedback(quantity = 1) {
    const toggle = document.querySelector(".wathba-cart-toggle");
    const badge = document.querySelector(".wathba-cart-count");

    if (toggle) {
      toggle.classList.remove("wathba-cart-bump");
      void toggle.offsetWidth;
      toggle.classList.add("wathba-cart-bump");

      setTimeout(() => {
        toggle.classList.remove("wathba-cart-bump");
      }, 700);
    }

    if (badge) {
      badge.classList.remove("wathba-cart-count-pop");
      void badge.offsetWidth;
      badge.classList.add("wathba-cart-count-pop");

      setTimeout(() => {
        badge.classList.remove("wathba-cart-count-pop");
      }, 700);
    }

    const bubble = document.createElement("div");
    bubble.className = "wathba-cart-added-bubble";
    bubble.textContent = txt(`+${quantity} تمت الإضافة`, `+${quantity} Added`);

    if (toggle) {
      const rect = toggle.getBoundingClientRect();
      bubble.style.top = `${rect.bottom + 10}px`;
      bubble.style.left = `${rect.left + rect.width / 2}px`;
    } else {
      bubble.style.top = "82px";
      bubble.style.right = "24px";
    }

    document.body.appendChild(bubble);

    setTimeout(() => {
      bubble.remove();
    }, 1100);
  }
  function ensureCartShell() {
    const tools = document.querySelector(".wathba-top-tools");

    if (tools && !tools.querySelector(".wathba-cart-toggle")) {
      const menuButton = tools.querySelector(".wathba-menu-toggle");

      const button = document.createElement("button");
      button.className = "wathba-cart-toggle";
      button.type = "button";
      button.setAttribute("aria-controls", "wathbaCartDrawer");
      button.setAttribute("aria-expanded", "false");
      button.innerHTML = `
        <span class="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
        <span class="wathba-cart-count">0</span>
      `;

      if (menuButton) {
        tools.insertBefore(button, menuButton);
      } else {
        tools.appendChild(button);
      }
    }

    if (!document.getElementById("wathbaCartDrawer")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `<div class="wathba-cart-drawer" id="wathbaCartDrawer" inert aria-hidden="true"></div>`
      );
    }

    updateCount();
    document.querySelector(".wathba-cart-toggle")?.setAttribute("aria-label", txt("فتح سلة الطلبات", "Open shopping cart"));
  }

  function addProduct(product, selectedVariant = null, quantity = 1, options = {}) {
    if (!product || !product.id) return;

    const variantKey = selectedVariant ? selectedVariant.en || selectedVariant.ar : "default";
    const key = `${product.id}__${variantKey}`;
    const items = readCart();
    const existing = items.find((item) => item.key === key);

    if (existing) {
      existing.qty += quantity;
    } else {
      items.push({
        key,
        id: product.id,
        name: product.name,
        category: product.category,
        price: {
          ar: typeof getProductPriceText === "function" ? getProductPriceText(product, "ar") : priceText(product),
          en: typeof getProductPriceText === "function" ? getProductPriceText(product, "en") : priceText(product)
        },
        variant: selectedVariant
          ? {
            ar: selectedVariant.ar || selectedVariant.en,
            en: selectedVariant.en || selectedVariant.ar
          }
          : null,
        qty: quantity
      });
    }

    saveCart(items);
    showCartAddFeedback(quantity);
  }

  function removeItem(key) {
    saveCart(readCart().filter((item) => item.key !== key));
  }

  function changeQty(key, amount) {
    const items = readCart();
    const item = items.find((x) => x.key === key);

    if (!item) return;

    item.qty = Math.max(1, Number(item.qty || 1) + amount);
    saveCart(items);
  }

  function clearCart() {
    cartNotesDraft = "";
    saveCart([]);
  }

  function orderCart() {
    const items = readCart();
    if (!items.length) return;

    const notesElement = document.getElementById("wathbaCartNotes");

    if (notesElement) {
      cartNotesDraft = notesElement.value;
    }

    const notes = cartNotesDraft.trim();

    const lines = items.map((item, index) => {
      const variant = item.variant ? itemName(item.variant) : "";

      if (lang() === "ar") {
        return `${index + 1}. المنتج: ${itemName(item.name)}
${variant ? `النوع / القياس: ${variant}\n` : ""}التصنيف: ${itemName(item.category)}
السعر: ${itemName(item.price)}
الكمية: ${item.qty}`;
      }

      return `${index + 1}. Product: ${itemName(item.name)}
${variant ? `Size / Type: ${variant}\n` : ""}Category: ${itemName(item.category)}
Price: ${itemName(item.price)}
Quantity: ${item.qty}`;
    });

    const message =
      lang() === "ar"
        ? `مرحبا WATHBA، أريد طلب المنتجات التالية:\n\n${lines.join("\n\n")}\n\n${notes ? `ملاحظات: ${notes}\n\n` : ""}هل المنتجات متوفرة؟`
        : `Hello WATHBA, I want to order these products:\n\n${lines.join("\n\n")}\n\n${notes ? `Notes: ${notes}\n\n` : ""}Are these products available?`;

    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`, "_blank");
  }

  function renderCart() {
    const drawer = document.getElementById("wathbaCartDrawer");
    if (!drawer) return;

    const items = readCart();
    const totalQty = cartCount();
    const uniqueCount = items.length;

    const body = items.length
      ? items
        .map((item, index) => {
          const variantText = item.variant ? itemName(item.variant) : "";
          const itemCategory = itemName(item.category);
          const itemPrice = itemName(item.price);

          return `
            <article class="wathba-cart-item" data-cart-key="${item.key}">
              <div class="wathba-cart-item-top">
                <div class="wathba-cart-item-thumb">
                  ${cartThumb(item) ? `<img src="${cartThumb(item).src}" alt="" width="64" height="64" loading="lazy" decoding="async"${cartThumb(item).drawing ? " data-wathba-drawing" : ""}>` : ""}
                  ${item.qty > 1 ? `<span class="wathba-cart-item-qty" aria-label="${txt("عدد القطع", "Pieces")}: ${item.qty}">×${item.qty}</span>` : ""}
                </div>

                <div class="wathba-cart-item-info">
                  <h3>${itemName(item.name)}</h3>

                  <p>
                    ${itemCategory}
                    ${variantText ? `<span>•</span> ${variantText}` : ""}
                  </p>
                </div>

                <button
                  class="wathba-cart-remove"
                  type="button"
                  data-cart-remove
                  aria-label="${txt("حذف المنتج", "Remove item")}"
                >
                  <span class="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
              </div>

              <div class="wathba-cart-item-bottom">
                <strong>${itemPrice}</strong>

                <div class="wathba-cart-stepper" role="group" aria-label="${txt("تغيير الكمية", "Change quantity")}">
                  <button type="button" data-cart-minus aria-label="${txt("تقليل", "Decrease")}">
                    <span class="material-symbols-outlined" aria-hidden="true">remove</span>
                  </button>

                  <b>${item.qty}</b>

                  <button type="button" data-cart-plus aria-label="${txt("زيادة", "Increase")}">
                    <span class="material-symbols-outlined" aria-hidden="true">add</span>
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("")
      : `
      <div class="wathba-cart-empty">
  <span class="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
  <h3>${txt("السلة فارغة", "Your cart is empty")}</h3>
  <p>${txt("أضف المنتجات التي تريدها، ثم اطلبها كلها برسالة واتساب واحدة.", "Add products, then order everything in one WhatsApp message.")}</p>
  <a class="wathba-cart-empty-link" href="products.html">
    ${txt("تصفح المنتجات", "Start Shopping")}
  </a>
</div>
    `;

    drawer.innerHTML = `
    <div class="wathba-cart-backdrop" data-cart-close></div>

    <div class="wathba-cart-panel ${items.length ? "" : "is-empty"}" role="dialog" aria-modal="true" aria-label="${txt("سلة الطلبات", "Shopping cart")}">
      <div class="wathba-cart-header">
        <div>
          <strong>WATHBA</strong>
          <h2>${txt("سلة الطلبات", "Your Cart")}</h2>

          <p>
            ${totalQty} ${txt("قطعة", "items")}
            ${uniqueCount ? ` • ${uniqueCount} ${txt("منتج", "products")}` : ""}
          </p>
        </div>

        <button class="wathba-cart-close" type="button" data-cart-close aria-label="${txt("إغلاق السلة", "Close cart")}">
          <span class="material-symbols-outlined" aria-hidden="true">close</span>
        </button>
      </div>

      <div class="wathba-cart-body">
        ${body}
      </div>

      <div class="wathba-cart-footer">
        <button class="wathba-cart-notes-toggle" type="button" data-cart-notes-toggle aria-controls="wathbaCartNotesSection" aria-expanded="${Boolean(cartNotesDraft)}">
          <span class="material-symbols-outlined" aria-hidden="true">edit_note</span>
          ${txt("إضافة ملاحظات / قياسات", "Add notes / sizes")}
        </button>

        <div class="wathba-cart-notes ${cartNotesDraft ? "open" : ""}" id="wathbaCartNotesSection">
          <label for="wathbaCartNotes">${txt("ملاحظات الطلب", "Order notes")}</label>
          <textarea
            id="wathbaCartNotes"
            rows="3"
            placeholder="${txt("مثال: اللون، القياس، عنوان التوصيل، أو أي ملاحظة...", "Example: color, size, delivery address, or any note...")}"
          >${cartNotesDraft}</textarea>
        </div>

        <div class="wathba-cart-summary">
          <span>${txt("الإجمالي", "Summary")}</span>
          <strong>${totalQty} ${txt("قطعة", "items")}</strong>
        </div>

        <button class="wathba-cart-order" type="button" data-cart-order ${items.length ? "" : "disabled"}>
          <span class="wathba-wa-glyph">${WATHBA_WA_SVG}</span>
          ${txt("اطلب الآن عبر واتساب", "Order now on WhatsApp")}
        </button>

        <button class="wathba-cart-clear" type="button" data-cart-clear ${items.length ? "" : "disabled"}>
          ${txt("تفريغ السلة", "Clear cart")}
        </button>
      </div>
    </div>
  `;
  }

  function openCart() {
    cartReturnFocus = document.activeElement;
    wathbaSetMobileMenuOpen(false);
    wathbaCloseDesktopMegaMenu(0);
    ensureCartShell();
    renderCart();
    const drawer = document.getElementById("wathbaCartDrawer");
    drawer?.removeAttribute("inert");
    drawer?.setAttribute("aria-hidden", "false");
    drawer?.classList.add("open");
    document.querySelector(".wathba-cart-toggle")?.setAttribute("aria-expanded", "true");
    wathbaSyncScrollLock();
    document.querySelector(".wathba-cart-close")?.focus({ preventScroll: true });
  }

  function closeCart() {
    document.getElementById("wathbaCartDrawer")?.classList.remove("open");
    document.querySelector(".wathba-cart-toggle")?.setAttribute("aria-expanded", "false");
    wathbaSyncScrollLock();
    if (cartReturnFocus?.isConnected) cartReturnFocus.focus({ preventScroll: true });
    const drawer = document.getElementById("wathbaCartDrawer");
    drawer?.setAttribute("inert", "");
    drawer?.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest(".wathba-cart-toggle")) {
      openCart();
    }

    if (event.target.closest("[data-cart-close]")) {
      closeCart();
    }

    if (event.target.closest("[data-cart-order]")) {
      orderCart();
    }

    if (event.target.closest("[data-cart-clear]")) {
      clearCart();
    }
    const notesToggle = event.target.closest("[data-cart-notes-toggle]");

    if (notesToggle) {
      const notes = document.getElementById("wathbaCartNotesSection");
      notes?.classList.toggle("open");
      notesToggle.setAttribute("aria-expanded", String(Boolean(notes?.classList.contains("open"))));
    }
    const cartItem = event.target.closest(".wathba-cart-item");

    if (cartItem && event.target.closest("[data-cart-plus]")) {
      changeQty(cartItem.dataset.cartKey, 1);
    }

    if (cartItem && event.target.closest("[data-cart-minus]")) {
      changeQty(cartItem.dataset.cartKey, -1);
    }

    if (cartItem && event.target.closest("[data-cart-remove]")) {
      removeItem(cartItem.dataset.cartKey);
    }
  });

  document.addEventListener("input", function (event) {
    const notes = event.target.closest("#wathbaCartNotes");

    if (notes) {
      cartNotesDraft = notes.value;
    }
  });

  document.addEventListener("keydown", function (event) {
    const drawer = document.getElementById("wathbaCartDrawer");
    if (!drawer?.classList.contains("open")) return;
    if (event.key === "Escape") closeCart();
    if (event.key !== "Tab") return;
    const controls = Array.from(drawer.querySelectorAll("a[href], button:not([disabled]), textarea"))
      .filter((node) => node.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first) return;
    if (event.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    setTimeout(ensureCartShell, 100);
    setTimeout(renderCart, 120);
  });

  document.addEventListener("wathba:langchange", function () {
    setTimeout(function () {
      ensureCartShell();
      renderCart();
    }, 100);
  });

  window.WathbaCart = {
    addProduct,
    open: openCart,
    clear: clearCart,
    getItems: readCart
  };
})();

/* WATHBA SCROLL REVEAL
   Content blocks below the first screen fade and rise into place as they scroll into view;
   cards in the same row follow each other. Content is never hidden unless the browser supports
   it, anything already on screen at load stays as it is, reduced-motion users get no motion,
   and a scroll check backs up the observer so nothing can stay hidden. */
(function () {
  if (typeof window === "undefined" || typeof document === "undefined" || !document.documentElement) return;
  if (!("IntersectionObserver" in window) || typeof window.requestAnimationFrame !== "function") return;

  const UNITS = "h1,h2,h3,h4,p,ul,ol,dl,table,details,figure,img,picture,blockquote,form,iframe," +
    ".academy-card,.product-card,.wathba-product-box,.glass-panel";
  const SKIP = "script,style,template,noscript,svg,canvas,button,input,select,textarea,label,br,hr,#home,.reveal,[hidden],[aria-hidden='true']";
  const pending = new Set();
  let observer = null;

  function isRow(parent) {
    if (parent.children.length < 2) return false;
    const style = getComputedStyle(parent);
    return style.display.includes("grid") || (style.display.includes("flex") && style.flexWrap === "wrap");
  }

  function collect(root, units) {
    for (const child of root.children) {
      if (child.matches(SKIP)) continue;
      const position = getComputedStyle(child).position;
      if (position === "fixed" || position === "sticky") continue;
      if (child.matches(UNITS) || (isRow(root) && child.offsetHeight >= 40)) units.push(child);
      else collect(child, units);
    }
    return units;
  }

  function reveal(element, delay) {
    if (!pending.delete(element)) return;
    observer.unobserve(element);
    element.style.setProperty("--wathba-sr-delay", delay + "ms");
    element.classList.add("wathba-sr-anim");
    requestAnimationFrame(() => element.classList.remove("wathba-sr-hide"));
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      element.classList.remove("wathba-sr-anim");
      element.style.removeProperty("--wathba-sr-delay");
    };
    element.addEventListener("transitionend", (event) => {
      if (event.target === element && event.propertyName === "opacity") done();
    });
    setTimeout(done, 1100 + delay);
  }

  function revealBatch(elements) {
    elements
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
      .forEach((element, index) => reveal(element, Math.min(index, 5) * 80));
  }

  function revealAll() {
    revealBatch(Array.from(pending));
  }

  // Backup for the observer: anything that has entered the screen at all is revealed, including
  // the last lines of a page that can never scroll higher than the bottom edge.
  let checking = false;
  function checkVisible() {
    if (checking) return;
    checking = true;
    requestAnimationFrame(() => {
      checking = false;
      const limit = window.innerHeight;
      revealBatch(Array.from(pending).filter((element) => element.getBoundingClientRect().top < limit));
      if (!pending.size) window.removeEventListener("scroll", checkVisible);
    });
  }

  function start() {
    const motion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    if (motion && motion.matches) return;
    const roots = Array.from(document.querySelectorAll("main, #wathbaFooter"));
    const units = roots.flatMap((root) => collect(root, []));
    const firstScreen = window.innerHeight;
    document.documentElement.classList.add("wathba-sr-ready");
    observer = new IntersectionObserver((entries) => {
      revealBatch(entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target));
    }, {rootMargin: "0px 0px -8% 0px", threshold: 0});
    units.forEach((element) => {
      if (element.getBoundingClientRect().top < firstScreen) return;
      element.classList.add("wathba-sr-hide");
      if (element.matches("img,picture,figure,iframe")) element.classList.add("wathba-sr-media");
      pending.add(element);
      observer.observe(element);
    });
    window.addEventListener("beforeprint", revealAll);
    if (motion && motion.addEventListener) motion.addEventListener("change", () => { if (motion.matches) revealAll(); });
    if (pending.size) window.addEventListener("scroll", checkVisible, {passive: true});
    // Content drawn by scripts after load (the product grid, filtered results, home product cards) joins in
    // too; only what is still below the screen when it appears is hidden.
    if (typeof MutationObserver !== "function") return;
    new MutationObserver((records) => {
      if (motion && motion.matches) return;
      const fresh = [];
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType !== 1 || node.matches(SKIP) || node.closest(".wathba-sr-hide")) return;
        if (getComputedStyle(node).position === "fixed") return;
        if (node.matches(UNITS) || (node.parentElement && isRow(node.parentElement) && node.offsetHeight >= 40)) fresh.push(node);
        else collect(node, fresh);
      }));
      const limit = window.innerHeight;
      fresh.forEach((element) => {
        if (pending.has(element) || element.getBoundingClientRect().top < limit) return;
        element.classList.add("wathba-sr-hide");
        if (element.matches("img,picture,figure,iframe")) element.classList.add("wathba-sr-media");
        pending.add(element);
        observer.observe(element);
      });
      if (pending.size) window.addEventListener("scroll", checkVisible, {passive: true});
    }).observe(document.querySelector("main") || document.body, {childList: true, subtree: true});
  }

  document.addEventListener("DOMContentLoaded", () => setTimeout(start, 0));
})();

// Social links in the footer, contact page and phone menu get a brand class (logo and colours in shared-ui.css).
function wathbaTagSocialLinks(root = document) {
  root.querySelectorAll('a[href*="instagram.com"], a[href*="tiktok.com"], a[href*="facebook.com"]').forEach((link) => {
    const brand = /instagram/.test(link.href) ? "instagram" : /tiktok/.test(link.href) ? "tiktok" : "facebook";
    if (link.matches(".wathba-footer-social-link, .wathba-contact-social-pill, .wathba-mobile-social-link")) link.classList.add("wathba-social-brand-" + brand);
  });
}
if (typeof MutationObserver === "function" && document.documentElement) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => wathbaTagSocialLinks());
  else wathbaTagSocialLinks();
  new MutationObserver(() => wathbaTagSocialLinks()).observe(document.documentElement, {childList: true, subtree: true});
}
