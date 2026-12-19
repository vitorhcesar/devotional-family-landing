import { useEffect, useRef, useState } from "react";
import { CHECKOUT_URL } from "../config";
import { copy } from "../content/landing";
import { checkoutHref } from "../lib/attribution";
import {
  FLOATING_CTA_FOOTER_SELECTOR,
  FLOATING_CTA_HERO_ID,
  FLOATING_CTA_HIDE_SECTION_IDS,
  anyPurchaseSectionVisible,
  rectIntersectsViewport,
  shouldShowFloatingCta,
} from "../lib/floating-cta";

const HIDE_ROOT_MARGIN_PX = 72;

function hideNodes(): HTMLElement[] {
  return FLOATING_CTA_HIDE_SECTION_IDS.map((id) => document.getElementById(id)).filter(
    (node): node is HTMLElement => node != null,
  );
}

function readFallbackVisibility(): {
  heroVisible: boolean;
  purchaseSectionVisible: boolean;
  footerVisible: boolean;
} {
  const viewport = { width: window.innerWidth, height: window.innerHeight };
  const hero = document.getElementById(FLOATING_CTA_HERO_ID);
  const footer = document.querySelector(FLOATING_CTA_FOOTER_SELECTOR);
  const purchaseVisibility: Record<string, boolean> = {};

  for (const node of hideNodes()) {
    purchaseVisibility[node.id] = rectIntersectsViewport(
      node.getBoundingClientRect(),
      viewport,
      HIDE_ROOT_MARGIN_PX,
    );
  }

  return {
    heroVisible: hero ? rectIntersectsViewport(hero.getBoundingClientRect(), viewport) : false,
    purchaseSectionVisible: anyPurchaseSectionVisible(purchaseVisibility),
    footerVisible: footer
      ? rectIntersectsViewport(footer.getBoundingClientRect(), viewport, HIDE_ROOT_MARGIN_PX)
      : false,
  };
}

export function FloatingCta({
  consentBlocking,
  menuOpen,
}: {
  consentBlocking: boolean;
  menuOpen: boolean;
}) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [purchaseSectionVisible, setPurchaseSectionVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const anchor = anchorRef.current;
    if (anchor) anchor.href = checkoutHref(window.location.search);
  }, []);

  useEffect(() => {
    const hero = document.getElementById(FLOATING_CTA_HERO_ID);
    const footer = document.querySelector(FLOATING_CTA_FOOTER_SELECTOR);
    const purchaseNodes = hideNodes();

    const applyFallback = () => {
      const next = readFallbackVisibility();
      setHeroVisible(next.heroVisible);
      setPurchaseSectionVisible(next.purchaseSectionVisible);
      setFooterVisible(next.footerVisible);
    };

    applyFallback();

    if (typeof IntersectionObserver !== "function") {
      let frame = 0;
      const onScroll = () => {
        if (frame) return;
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          applyFallback();
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (frame) window.cancelAnimationFrame(frame);
      };
    }

    const heroObserver = new IntersectionObserver(([entry]) => {
      setHeroVisible(Boolean(entry?.isIntersecting));
    });
    if (hero) heroObserver.observe(hero);
    else setHeroVisible(false);

    const hideVisible = new Map<Element, boolean>();
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    for (const node of purchaseNodes) {
      hideVisible.set(node, rectIntersectsViewport(node.getBoundingClientRect(), viewport, HIDE_ROOT_MARGIN_PX));
    }
    if (footer) {
      hideVisible.set(footer, rectIntersectsViewport(footer.getBoundingClientRect(), viewport, HIDE_ROOT_MARGIN_PX));
    }

    const hideObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) hideVisible.set(entry.target, entry.isIntersecting);
        const purchaseVisibility: Record<string, boolean> = {};
        for (const node of purchaseNodes) {
          purchaseVisibility[node.id] = Boolean(hideVisible.get(node));
        }
        setPurchaseSectionVisible(anyPurchaseSectionVisible(purchaseVisibility));
        setFooterVisible(footer ? Boolean(hideVisible.get(footer)) : false);
      },
      { rootMargin: `0px 0px ${HIDE_ROOT_MARGIN_PX}px 0px`, threshold: 0 },
    );

    for (const node of purchaseNodes) hideObserver.observe(node);
    if (footer) hideObserver.observe(footer);

    return () => {
      heroObserver.disconnect();
      hideObserver.disconnect();
    };
  }, []);

  const visible = shouldShowFloatingCta({
    heroVisible,
    purchaseSectionVisible,
    footerVisible,
    consentBlocking,
    menuOpen,
  });

  return (
    <div
      className={`floating-cta-dock${visible ? " is-visible" : ""}`}
      aria-hidden={visible ? undefined : true}
      inert={!visible}
    >
      <a
        ref={anchorRef}
        href={CHECKOUT_URL}
        className="floating-cta-btn"
        tabIndex={visible ? undefined : -1}
        onClick={(event) => {
          event.currentTarget.href = checkoutHref(window.location.search);
        }}
      >
        <span>{copy.floatingCta.cta}</span>
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>
    </div>
  );
}
