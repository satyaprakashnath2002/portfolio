"use client";

import { useEffect } from "react";
import {
  Navigation,
  Hero,
  About,
  Stack,
  Work,
  Journey,
  Quality,
  Certifications,
  Contact,
  Footer,
  FloatingControls,
} from "./PortfolioSections";

export default function Portfolio() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const canObserve = "IntersectionObserver" in window;
    const revealElements = document.querySelectorAll<HTMLElement>(".st, .rv, #ed, #rail2, #dash, .cert-card");
    const timers: number[] = [];
    const pointerGlow = (event: PointerEvent) => {
      root.style.setProperty("--x", `${event.clientX}px`);
      root.style.setProperty("--y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", pointerGlow, { passive: true });

    document.querySelector<HTMLSpanElement>("#yr")!.textContent = String(new Date().getFullYear());

    const name = document.querySelector<HTMLElement>("#nm");
    if (name) {
      const text = name.textContent ?? "";
      name.replaceChildren();
      name.setAttribute("aria-label", text);
      Array.from(text).forEach((character, index) => {
        const letter = document.createElement("span");
        letter.className = "l";
        letter.setAttribute("aria-hidden", "true");
        letter.style.animationDelay = `${index * 45}ms`;
        letter.innerHTML = character === " " ? "&nbsp;" : character;
        name.append(letter);
        if (character === " ") name.append(document.createElement("wbr"));
      });
    }

    const typedText = ' --header "Accept: dev/full-stack"';
    const typedOutput = document.querySelector<HTMLElement>("#ty");
    if (typedOutput && !reducedMotion) {
      let character = 0;
      const typeNext = () => {
        typedOutput.textContent = typedText.slice(0, character++);
        if (character <= typedText.length) timers.push(window.setTimeout(typeNext, 45));
      };
      typeNext();
    } else if (typedOutput) {
      typedOutput.textContent = typedText;
    }

    const counterObserver = canObserve ? new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        currentObserver.unobserve(entry.target);
        const element = entry.target as HTMLElement;
        const target = Number(element.dataset.n);
        const suffix = element.dataset.s ?? "";
        const decimals = Number(element.dataset.d ?? (target % 1 ? 1 : 0));
        const startedAt = performance.now();
        const animate = (now: number) => {
          const progress = reducedMotion ? 1 : Math.min(1, (now - startedAt) / 1200);
          const value = target * (1 - Math.pow(1 - progress, 3));
          element.textContent = `${value.toFixed(decimals)}${progress === 1 ? suffix : ""}`;
          if (progress < 1) window.requestAnimationFrame(animate);
        };
        window.requestAnimationFrame(animate);
      });
    }, { threshold: 0.5 }) : undefined;
    document.querySelectorAll<HTMLElement>("[data-n]").forEach((element) => {
      if (counterObserver) counterObserver.observe(element);
      else {
        const value = Number(element.dataset.n);
        element.textContent = `${value.toFixed(Number(element.dataset.d ?? (value % 1 ? 1 : 0)))}${element.dataset.s ?? ""}`;
      }
    });

    let observer: IntersectionObserver | undefined;
    if (canObserve && !reducedMotion) {
      root.classList.add("js-motion");
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
            if (entry.target.matches(".cert-card")) observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.18 });
      revealElements.forEach((element) => observer?.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("on"));
    }

    const pipe = document.querySelector<HTMLElement>("#pipe");
    const fill = document.querySelector<SVGLineElement>("#fill");
    const packet = document.querySelector<SVGCircleElement>("#pkt");
    const progress = document.querySelector<HTMLElement>("#pgl");
    const backToTop = document.querySelector<HTMLButtonElement>("#top");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("#lk a"));
    const journeyCards = Array.from(document.querySelectorAll<HTMLElement>(".sc"));

    const updateScrollState = () => {
      if (pipe && fill && packet) {
        const bounds = pipe.getBoundingClientRect();
        const distance = Math.max(0, Math.min(bounds.height, window.innerHeight * 0.55 - bounds.top));
        fill.setAttribute("y2", String(distance));
        packet.setAttribute("cy", String(distance));
      }
      if (progress) {
        const scrollable = root.scrollHeight - window.innerHeight;
        progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
      }
      backToTop?.classList.toggle("on", window.scrollY > 600);
      let current = "";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = section.id;
      });
      navLinks.forEach((link) => link.classList.toggle("cur", link.getAttribute("href") === `#${current}`));
      journeyCards.forEach((card, index) => {
        let covered = 0;
        for (let next = index + 1; next < journeyCards.length; next += 1) {
          if (journeyCards[next].getBoundingClientRect().top <= 80 + next * 26 + 4) covered += 1;
        }
        card.style.transform = `scale(${1 - covered * 0.05})`;
        card.style.filter = covered ? `brightness(${1 - covered * 0.2})` : "";
      });
    };
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    updateScrollState();

    const menuButton = document.querySelector<HTMLButtonElement>("#mb");
    const links = document.querySelector<HTMLElement>("#lk");
    const closeMenu = () => {
      links?.classList.remove("o");
      menuButton?.setAttribute("aria-expanded", "false");
    };
    const toggleMenu = () => {
      const opened = links?.classList.toggle("o") ?? false;
      menuButton?.setAttribute("aria-expanded", String(opened));
    };
    menuButton?.addEventListener("click", toggleMenu);
    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    const themeButton = document.querySelector<HTMLButtonElement>("#th");
    const toggleTheme = () => {
      const current = root.getAttribute("data-theme") ?? (window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark");
      root.setAttribute("data-theme", current === "dark" ? "light" : "dark");
    };
    themeButton?.addEventListener("click", toggleTheme);

    const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>(".fl button"));
    const projectCards = Array.from(document.querySelectorAll<HTMLElement>(".pc"));
    const filterProjects = (event: Event) => {
      const button = event.currentTarget as HTMLButtonElement;
      const filter = button.dataset.f ?? "all";
      filterButtons.forEach((filterButton) => filterButton.setAttribute("aria-pressed", String(filterButton === button)));
      projectCards.forEach((card) => card.classList.toggle("hide", filter !== "all" && card.dataset.c !== filter));
    };
    filterButtons.forEach((button) => button.addEventListener("click", filterProjects));

    const projectRail = document.querySelector<HTMLElement>("#rail2");
    document.querySelector<HTMLButtonElement>("#nx")?.addEventListener("click", () => projectRail?.scrollBy({ left: 320, behavior: "smooth" }));
    document.querySelector<HTMLButtonElement>("#pv")?.addEventListener("click", () => projectRail?.scrollBy({ left: -320, behavior: "smooth" }));
    let dragging = false;
    let dragStart = 0;
    let scrollStart = 0;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !projectRail) return;
      dragging = true;
      dragStart = event.clientX;
      scrollStart = projectRail.scrollLeft;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (dragging && projectRail) projectRail.scrollLeft = scrollStart - (event.clientX - dragStart);
    };
    const stopDragging = () => { dragging = false; };
    projectRail?.addEventListener("pointerdown", onPointerDown);
    projectRail?.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopDragging);

    const backToTopClick = () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    backToTop?.addEventListener("click", backToTopClick);

    const sendButton = document.querySelector<HTMLButtonElement>("#send");
    const moveSendButton = (event: PointerEvent) => {
      if (reducedMotion || !sendButton) return;
      const bounds = sendButton.getBoundingClientRect();
      sendButton.style.transform = `translate(${(event.clientX - bounds.left - bounds.width / 2) * 0.12}px, ${(event.clientY - bounds.top - bounds.height / 2) * 0.3}px)`;
    };
    const resetSendButton = () => { if (sendButton) sendButton.style.transform = ""; };
    sendButton?.addEventListener("pointermove", moveSendButton);
    sendButton?.addEventListener("pointerleave", resetSendButton);

    const toastElement = document.querySelector<HTMLElement>("#toast");
    const showToast = (message: string) => {
      if (!toastElement) return;
      toastElement.textContent = message;
      toastElement.classList.add("on");
      timers.push(window.setTimeout(() => toastElement.classList.remove("on"), 3200));
    };
    const form = document.querySelector<HTMLFormElement>("#f");
    const showFieldError = (fieldId: string, errorId: string, isValid: boolean, message: string) => {
      document.querySelector<HTMLElement>(`#${fieldId}`)?.setAttribute("aria-invalid", String(!isValid));
      const error = document.querySelector<HTMLElement>(`#${errorId}`);
      if (error) error.textContent = isValid ? "" : `? ${message}`;
      return isValid;
    };
    const submitContact = (event: SubmitEvent) => {
      event.preventDefault();
      const nameInput = document.querySelector<HTMLInputElement>("#n");
      const emailInput = document.querySelector<HTMLInputElement>("#e");
      const messageInput = document.querySelector<HTMLTextAreaElement>("#m");
      const nameValue = nameInput?.value.trim() ?? "";
      const emailValue = emailInput?.value.trim() ?? "";
      const messageValue = messageInput?.value.trim() ?? "";
      const valid = [
        showFieldError("n", "en", nameValue.length > 1, "Please enter your name."),
        showFieldError("e", "ee", /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailValue), "Enter a valid email."),
        showFieldError("m", "em", messageValue.length > 9, "Please write at least 10 characters."),
      ];
      if (valid.includes(false)) {
        showToast("Please fix the highlighted fields.");
        return;
      }
      const response = document.querySelector<HTMLElement>("#rs");
      if (!response) return;
      response.innerHTML = '<div class="stt"><span class="badge pend">PREPARING...</span></div><pre>Opening your email app...</pre>';
      timers.push(window.setTimeout(() => {
        window.location.href = `mailto:nathsatya2002@gmail.com?subject=${encodeURIComponent(`Portfolio enquiry from ${nameValue}`)}&body=${encodeURIComponent(`${messageValue}\n\n- ${nameValue} (${emailValue})`)}`;
        showToast("Opening your email app...");
        form?.reset();
      }, 450));
    };
    form?.addEventListener("submit", submitContact);

    return () => {
      observer?.disconnect();
      counterObserver?.disconnect();
      window.removeEventListener("pointermove", pointerGlow);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      menuButton?.removeEventListener("click", toggleMenu);
      navLinks.forEach((link) => link.removeEventListener("click", closeMenu));
      themeButton?.removeEventListener("click", toggleTheme);
      filterButtons.forEach((button) => button.removeEventListener("click", filterProjects));
      projectRail?.removeEventListener("pointerdown", onPointerDown);
      projectRail?.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDragging);
      backToTop?.removeEventListener("click", backToTopClick);
      sendButton?.removeEventListener("pointermove", moveSendButton);
      sendButton?.removeEventListener("pointerleave", resetSendButton);
      form?.removeEventListener("submit", submitContact);
      timers.forEach(window.clearTimeout);
      root.classList.remove("js-motion");
    };
  }, []);

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <div id="glow" />
      <Navigation />
      <main id="top0">
        <Hero /><About /><Stack /><Work /><Journey /><Quality /><Certifications /><Contact /><Footer />
      </main>
      <FloatingControls />
    </>
  );
}
