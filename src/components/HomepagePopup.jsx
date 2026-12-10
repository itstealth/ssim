"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Radix Dialog is only needed once the popup opens, so it is fetched on
// demand instead of shipping with the homepage's first-load JavaScript.
const loadPopupDialog = () => import("./HomepagePopupDialog");
const HomepagePopupDialog = dynamic(loadPopupDialog, { ssr: false });

const POPUP_DISMISSED_KEY = "ssim-admissions-2027-popup-v2-dismissed";

export default function HomepagePopup() {
  const [isOpen, setIsOpen] = useState(false);
  // Stays true after the first open so the dialog can play its close animation.
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(POPUP_DISMISSED_KEY)) {
      return undefined;
    }

    let isCancelled = false;
    let delayElapsed = false;
    let hasInteracted = false;
    let imageStarted = false;
    let announcementImage;
    let handleImageReady;

    const loadAndRevealPopup = () => {
      if (isCancelled || imageStarted || !delayElapsed || !hasInteracted) return;
      imageStarted = true;
      announcementImage = new window.Image();
      const dialogReady = loadPopupDialog().catch(() => null);
      handleImageReady = async () => {
        try {
          await announcementImage.decode();
        } catch {
          // The load event remains a safe fallback if decode is unavailable.
        }
        await dialogReady;

        if (!isCancelled) {
          setHasOpened(true);
          setIsOpen(true);
        }
      };

      announcementImage.addEventListener("load", handleImageReady, { once: true });
      announcementImage.addEventListener("error", handleImageReady, { once: true });
      announcementImage.src = "/homepage-popup-admissions-2027-v2.webp";

      if (announcementImage.complete) handleImageReady();
    };

    const markInteraction = () => {
      hasInteracted = true;
      loadAndRevealPopup();
    };
    const events = ["pointerdown", "keydown", "scroll"];
    events.forEach((eventName) => {
      window.addEventListener(eventName, markInteraction, { once: true, passive: true });
    });

    // The popup remains automatic for engaged visitors, while non-interacting
    // page loads stay visually stable for Core Web Vitals.
    const timer = window.setTimeout(() => {
      delayElapsed = true;
      loadAndRevealPopup();
    }, 8000);

    return () => {
      isCancelled = true;
      window.clearTimeout(timer);
      events.forEach((eventName) => window.removeEventListener(eventName, markInteraction));
      announcementImage?.removeEventListener("load", handleImageReady);
      announcementImage?.removeEventListener("error", handleImageReady);
    };
  }, []);

  const handleOpenChange = (open) => {
    setIsOpen(open);

    if (!open) {
      window.sessionStorage.setItem(POPUP_DISMISSED_KEY, "true");
    }
  };

  if (!hasOpened) return null;

  return (
    <HomepagePopupDialog isOpen={isOpen} handleOpenChange={handleOpenChange} />
  );
}
