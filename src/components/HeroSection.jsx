"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Hero slides are served as pre-sized static WebP files (public/home-banners/opt)
// instead of through /_next/image. The on-demand optimizer is slow on the Azure
// host for first-time visitors, which left the hero blank for a long time.
const SLIDE_WIDTHS = [640, 1080, 1920];
const slideSrc = (n, w) => `/home-banners/opt/slide-${n}-${w}.webp`;
const slideSrcSet = (n) => SLIDE_WIDTHS.map((w) => `${slideSrc(n, w)} ${w}w`).join(", ");

const heroSlides = [
  {
    n: 1,
    alt: "Welcome Prof. YLR Moorthi, Mentor, to the SSIM family",
  },
  {
    n: 2,
    alt: "SSIM CAT merit scholarship of up to four lakh rupees for candidates scoring 80 percentile or above",
  },
  {
    n: 3,
    alt: "Every SSIM student receives an Apple MacBook as a learning tool; admissions open for 2027",
  },
  {
    n: 4,
    alt: "Placed before placement season starts: M Satish Kumar, PGDM-BA 2025-27 batch, placed at Trinamix as Associate Business Analyst with the highest package of 16 lakh",
  },
];

const HeroSection = ({ className = "" }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [visibleCanvas, setVisibleCanvas] = useState(null);
  const firstCanvasRef = useRef(null);
  const secondCanvasRef = useRef(null);
  const slideCacheRef = useRef(new Map());

  const loadSlide = useCallback((slideIndex) => {
    if (slideIndex === 0) return Promise.resolve(null);

    const cachedSlide = slideCacheRef.current.get(slideIndex);
    if (cachedSlide) return cachedSlide;

    const sourceWidth = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    const requestedWidth = SLIDE_WIDTHS.find((width) => width >= sourceWidth) || 1920;
    const optimizedSource = slideSrc(heroSlides[slideIndex].n, requestedWidth);

    const slidePromise = new Promise((resolve, reject) => {
      const image = new window.Image();
      image.decoding = "async";
      // Decode off the main thread before drawImage, so switching slides does
      // not block the page with a synchronous image decode.
      image.onload = () => {
        const decoded = typeof image.decode === "function" ? image.decode() : Promise.resolve();
        decoded.catch(() => {}).then(() => resolve(image));
      };
      image.onerror = reject;
      image.src = optimizedSource;
    });

    slideCacheRef.current.set(slideIndex, slidePromise);
    return slidePromise;
  }, []);

  const showSlide = useCallback(async (slideIndex) => {
    if (slideIndex === 0) {
      setActiveSlide(0);
      setVisibleCanvas(null);
      return;
    }

    try {
      const image = await loadSlide(slideIndex);
      const nextCanvasIndex = visibleCanvas === 0 ? 1 : 0;
      const canvas = nextCanvasIndex === 0 ? firstCanvasRef.current : secondCanvasRef.current;
      const context = canvas?.getContext("2d");

      if (!canvas || !context || !image) return;

      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      setActiveSlide(slideIndex);
      setVisibleCanvas(nextCanvasIndex);
    } catch {
      // Keep the current slide visible if the next campaign image fails.
    }
  }, [loadSlide, visibleCanvas]);

  useEffect(() => {
    if (hasInteracted) return undefined;

    const activateCarousel = () => setHasInteracted(true);
    const events = ["pointerdown", "keydown", "scroll"];
    events.forEach((eventName) => {
      window.addEventListener(eventName, activateCarousel, { once: true, passive: true });
    });

    return () => {
      events.forEach((eventName) => window.removeEventListener(eventName, activateCarousel));
    };
  }, [hasInteracted]);

  useEffect(() => {
    if (isPaused || !hasInteracted) return undefined;

    const nextSlide = (activeSlide + 1) % heroSlides.length;
    const preloadTimer = window.setTimeout(() => {
      void loadSlide(nextSlide);
    }, 1800);

    const transitionTimer = window.setTimeout(() => {
      void showSlide(nextSlide);
    }, 3000);

    return () => {
      window.clearTimeout(preloadTimer);
      window.clearTimeout(transitionTimer);
    };
  }, [activeSlide, hasInteracted, isPaused, loadSlide, showSlide]);

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#2c0649] ${className}`}
      aria-roledescription="carousel"
      aria-label="SSIM homepage highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative aspect-[1920/901] w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slideSrc(1, 1920)}
          srcSet={slideSrcSet(1)}
          sizes="100vw"
          width={1920}
          height={901}
          alt={activeSlide === 0 ? heroSlides[0].alt : ""}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain"
          aria-hidden={activeSlide !== 0}
        />

        {[firstCanvasRef, secondCanvasRef].map((canvasRef, index) => (
          <canvas
            key={index}
            ref={canvasRef}
            role="img"
            aria-label={visibleCanvas === index ? heroSlides[activeSlide].alt : undefined}
            aria-hidden={visibleCanvas !== index}
            className={`absolute inset-0 z-10 h-full w-full object-contain transition-opacity duration-700 motion-reduce:transition-none ${
              visibleCanvas === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur-sm sm:bottom-4">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.n}
            type="button"
            onClick={() => {
              setHasInteracted(true);
              void showSlide(index);
            }}
            aria-label={`Show slide ${index + 1} of ${heroSlides.length}`}
            aria-current={index === activeSlide ? "true" : undefined}
            className={`group grid h-6 place-items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4bc0b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2c0649] ${
              index === activeSlide ? "w-8" : "w-6"
            }`}
          >
            <span
              aria-hidden="true"
              className={`block h-2.5 rounded-full border border-white transition-all duration-300 sm:h-3 ${
                index === activeSlide
                  ? "w-7 bg-[#f4bc0b]"
                  : "w-2.5 bg-white/75 group-hover:bg-white sm:w-3"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
