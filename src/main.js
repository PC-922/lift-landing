import { landingConfig } from "./config.js";

const translations = {
  es: {
    languageLabel: "Idioma",
    pageTitle: "LIFT — Entrena. Registra. Progresa.",
    pageDescription: "Entrena a tu manera con LIFT. Organiza tus rutinas, registra cada sesión y sigue tu evolución.",
    phoneCarouselLabel: "Capturas de LIFT en el móvil",
    watchCarouselLabel: "Notificaciones de LIFT en el reloj",
    carouselControlsLabel: "Controles de las capturas",
    carouselRoleDescription: "carrusel",
    slideRoleDescription: "diapositiva",
    eyebrow: "Entrena a tu manera",
    headlineFirst: "Entrena. Registra.",
    headlineSecond: "Progresa.",
    description: "Organiza tus rutinas, registra cada sesión y sigue tu evolución.",
    webCta: "Abrir Lift Web",
    iosCta: "Descargar en la App Store",
    iosBetaCta: "Probar la beta en iPhone y iPad",
    iosBetaHint: "Se instala con TestFlight.",
    iosPendingCta: "Descargar para iOS",
    androidNote: "En Android, puedes instalar Lift Web desde el navegador.",
    previousImage: "Captura anterior",
    nextImage: "Siguiente captura",
    chooseImage: "Elegir captura",
    slidePosition: "Captura {index} de {count}",
    routineImageAlt: "Detalle de un día de rutina con series, repeticiones y descansos.",
    workoutImageAlt: "Entrenamiento en curso con registro de series, peso y repeticiones.",
    libraryImageAlt: "Biblioteca de ejercicios con grupos musculares y favoritos.",
    progressImageAlt: "Resumen de progreso con cambios recientes en los registros.",
    watchRestEndedImageAlt: "Notificación de LIFT: el descanso ha terminado. Puedes volver a la app cuando estés listo.",
    featuresLabel: "Características de LIFT",
    featureRoutinesTitle: "Rutinas flexibles",
    featureRoutinesBody: "Organiza tus entrenamientos como mejor te encaje.",
    featureLogTitle: "Registro a tu ritmo",
    featureLogBody: "Anota series, peso y repeticiones de forma clara.",
    featureProgressTitle: "Sigue tu progreso",
    featureProgressBody: "Observa tu evolución y mantén la constancia.",
    resourcesLabel: "Recursos de LIFT",
    webPrivacy: "Privacidad de LIFT Web",
    iosPrivacy: "Privacidad de iOS",
    iosSupport: "Soporte de iOS",
    iosPending: "Añade el enlace de App Store en src/config.js",
  },
  en: {
    languageLabel: "Language",
    pageTitle: "LIFT — Train. Track. Progress.",
    pageDescription: "Train your way with LIFT. Organize your routines, log every session, and follow your progress.",
    phoneCarouselLabel: "LIFT screenshots on the phone",
    watchCarouselLabel: "LIFT notifications on the watch",
    carouselControlsLabel: "Screenshot controls",
    carouselRoleDescription: "carousel",
    slideRoleDescription: "slide",
    eyebrow: "Train your way",
    headlineFirst: "Train. Track.",
    headlineSecond: "Progress.",
    description: "Organize your routines, log every session, and follow your progress.",
    webCta: "Open Lift Web",
    iosCta: "Download on the App Store",
    iosBetaCta: "Try the beta on iPhone and iPad",
    iosBetaHint: "Requires TestFlight.",
    iosPendingCta: "Download for iOS",
    androidNote: "On Android, install Lift Web from your browser.",
    previousImage: "Previous screenshot",
    nextImage: "Next screenshot",
    chooseImage: "Choose screenshot",
    slidePosition: "Screenshot {index} of {count}",
    routineImageAlt: "A routine day with sets, reps, and rest times.",
    workoutImageAlt: "An active workout showing sets, weight, and repetitions.",
    libraryImageAlt: "Exercise library with muscle groups and favorites.",
    progressImageAlt: "Progress summary with recent changes in training records.",
    watchRestEndedImageAlt: "LIFT notification: rest is over. You can return to the app when you are ready.",
    featuresLabel: "LIFT features",
    featureRoutinesTitle: "Flexible routines",
    featureRoutinesBody: "Organize your workouts to fit the way you train.",
    featureLogTitle: "Log at your pace",
    featureLogBody: "Track sets, weight, and reps clearly.",
    featureProgressTitle: "Follow your progress",
    featureProgressBody: "See your progress and stay consistent.",
    resourcesLabel: "LIFT resources",
    webPrivacy: "LIFT Web privacy",
    iosPrivacy: "iOS privacy",
    iosSupport: "iOS support",
    iosPending: "Add the App Store link in src/config.js",
  },
};

const logo = document.querySelector(".brand__mark");
if (logo) logo.src = landingConfig.logo;

const webLink = document.querySelector('[data-link="web"]');
if (webLink) webLink.href = landingConfig.links.web;

const iosLink = document.querySelector('[data-link="ios"]');
const iosStoreUrl = landingConfig.links.iosAppStore.trim();
const iosBetaUrl = landingConfig.links.iosTestFlight.trim();
const iosUrl = iosStoreUrl || iosBetaUrl;
const iosCtaKey = iosStoreUrl ? "iosCta" : iosBetaUrl ? "iosBetaCta" : "iosPendingCta";
if (iosLink) {
  iosLink.href = iosUrl || "#ios-link-pending";
  if (iosUrl) iosLink.removeAttribute("aria-disabled");
  else iosLink.addEventListener("click", (event) => event.preventDefault());
}

function currentCopy() {
  return translations[document.documentElement.lang] || translations.es;
}

function initializeCarousel(carousel, screenshots, labelKey) {
  if (!carousel) return null;
  const slidesContainer = carousel.querySelector("[data-carousel-slides]");
  const dotsContainer = carousel.querySelector("[data-carousel-dots]");
  const statusMessage = carousel.querySelector("[data-carousel-status]");
  const controls = carousel.querySelector("[data-carousel-controls]");
  const previousButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const toggleButton = carousel.querySelector("[data-carousel-toggle]");
  if (!slidesContainer || !dotsContainer || !screenshots.length) {
    carousel.hidden = true;
    return null;
  }
  const slides = [];
  const dots = [];
  let activeIndex = 0;
  let userPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hovered = false;
  let focused = false;
  let pointerStart = null;
  let autoplayTimer;
  if (controls) controls.hidden = screenshots.length < 2;

  function updateCarouselLanguage() {
    const copy = currentCopy();
    carousel.setAttribute("aria-label", copy[labelKey]);
    carousel.setAttribute("aria-roledescription", copy.carouselRoleDescription);
    controls?.setAttribute("aria-label", copy.carouselControlsLabel);
    previousButton?.setAttribute("aria-label", copy.previousImage);
    nextButton?.setAttribute("aria-label", copy.nextImage);
    dotsContainer.setAttribute("aria-label", copy.chooseImage);

    slides.forEach((slide, index) => {
      const alt = copy[screenshots[index].altKey] || "";
      slide.setAttribute("aria-roledescription", copy.slideRoleDescription);
      slide.setAttribute("aria-label", copy.slidePosition.replace("{index}", index + 1).replace("{count}", slides.length));
      const image = slide.querySelector("img");
      const screenshot = screenshots[index];
      const src = document.documentElement.lang === "en" ? screenshot.srcEn || screenshot.src : screenshot.src;
      if (image.getAttribute("src") !== src) image.src = src;
      image.alt = alt;
      dots[index].setAttribute("aria-label", `${copy.chooseImage}: ${alt}`);
    });

    if (toggleButton) {
      toggleButton.textContent = userPaused ? copy.resumeCarousel : copy.pauseCarousel;
      toggleButton.setAttribute("aria-label", userPaused ? copy.resumeCarousel : copy.pauseCarousel);
      toggleButton.setAttribute("aria-pressed", String(userPaused));
    }
  }

  function updateSlides(announce = false) {
    const copy = currentCopy();
    slides.forEach((slide, index) => {
      const active = index === activeIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      dots[index].setAttribute("aria-current", String(active));
    });

    if (announce && statusMessage) {
      statusMessage.textContent = copy.slidePosition.replace("{index}", activeIndex + 1).replace("{count}", slides.length);
    }
  }

  function scheduleAutoplay() {
    window.clearInterval(autoplayTimer);
    const canAdvance = screenshots.length > 1 && !userPaused && !hovered && !focused && !pointerStart && !document.hidden;
    if (!canAdvance) return;
    autoplayTimer = window.setInterval(() => goToSlide(activeIndex + 1, false), landingConfig.carouselIntervalMs || 5600);
  }

  function goToSlide(index, manual = true) {
    activeIndex = (index + slides.length) % slides.length;
    if (manual) userPaused = true;
    updateSlides(manual);
    updateCarouselLanguage();
    scheduleAutoplay();
  }
  screenshots.forEach((screenshot, index) => {
    const slide = document.createElement("figure");
    slide.className = "carousel-slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", translations.es.slideRoleDescription);
    slide.setAttribute("aria-hidden", "true");

    const image = new Image();
    image.src = screenshot.src;
    image.alt = "";
    image.decoding = "async";
    slide.append(image);
    slidesContainer.append(slide);
    slides.push(slide);

    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.type = "button";
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.append(dot);
    dots.push(dot);
  });

  if (screenshots.length > 1) {
    previousButton?.addEventListener("click", () => goToSlide(activeIndex - 1));
    nextButton?.addEventListener("click", () => goToSlide(activeIndex + 1));
    toggleButton?.addEventListener("click", () => {
      userPaused = !userPaused;
      if (!userPaused) focused = false;
      updateCarouselLanguage();
      scheduleAutoplay();
    });

    carousel.addEventListener("mouseenter", () => { hovered = true; scheduleAutoplay(); });
    carousel.addEventListener("mouseleave", () => { hovered = false; scheduleAutoplay(); });
    carousel.addEventListener("focusin", () => { focused = true; scheduleAutoplay(); });
    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        focused = false;
        scheduleAutoplay();
      }
    });

    const screen = carousel.querySelector("[data-carousel-screen]");
    screen?.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.pointerType !== "touch") return;
      pointerStart = { id: event.pointerId, x: event.clientX };
      screen.setPointerCapture(event.pointerId);
      scheduleAutoplay();
    });
    screen?.addEventListener("pointerup", (event) => {
      if (pointerStart?.id !== event.pointerId) return;
      const distance = event.clientX - pointerStart.x;
      pointerStart = null;
      if (Math.abs(distance) > 40) goToSlide(activeIndex + (distance < 0 ? 1 : -1));
      else scheduleAutoplay();
    });
    screen?.addEventListener("lostpointercapture", (event) => {
      if (pointerStart?.id !== event.pointerId) return;
      pointerStart = null;
      scheduleAutoplay();
    });
    screen?.addEventListener("pointercancel", (event) => {
      if (pointerStart?.id !== event.pointerId) return;
      pointerStart = null;
      scheduleAutoplay();
    });
    document.addEventListener("visibilitychange", scheduleAutoplay);

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionPreference.addEventListener?.("change", (event) => {
      if (event.matches) userPaused = true;
      updateCarouselLanguage();
      scheduleAutoplay();
    });
  }
  updateSlides();
  updateCarouselLanguage();
  scheduleAutoplay();
  return updateCarouselLanguage;
}

const updateCarouselLanguages = [
  initializeCarousel(document.querySelector('[data-carousel="phone"]'), landingConfig.screenshots || [], "phoneCarouselLabel"),
  initializeCarousel(document.querySelector('[data-carousel="watch"]'), landingConfig.watchScreenshots || [], "watchCarouselLabel"),
].filter(Boolean);

function updateCarouselsLanguage() {
  updateCarouselLanguages.forEach((updateLanguage) => updateLanguage());
}

function setLanguage(language) {
  const copy = translations[language];
  if (!copy) return;
  document.documentElement.lang = language;
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]').content = copy.pageDescription;
  document.querySelector(".language-switch").setAttribute("aria-label", copy.languageLabel);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key === "iosCta") element.textContent = copy[iosCtaKey];
    else if (key && copy[key]) element.textContent = copy[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (key && copy[key]) element.setAttribute("aria-label", copy[key]);
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if (iosLink) {
    if (!iosUrl) iosLink.title = copy.iosPending;
    else if (!iosStoreUrl) iosLink.title = copy.iosBetaHint;
    else iosLink.removeAttribute("title");
  }
  updateCarouselsLanguage();
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    if (language === "en" || language === "es") setLanguage(language);
  });
});

setLanguage("es");
