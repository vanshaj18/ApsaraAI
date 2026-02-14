import React, { useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LiquidMetalButton from "../../components/liquid-metal-button";

const Hero: React.FC = () => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const pixelGridRef = useRef<HTMLDivElement>(null);

  const handleCardLeave = () => {
    const card = cardRef.current;
    const pixelGrid = pixelGridRef.current;
    if (!card || !pixelGrid) return;

    const gridSize = 4;
    const pixelSize = 100 / gridSize;
    pixelGrid.innerHTML = "";

    const total = gridSize * gridSize;
    const clearIndices = new Set<number>();
    while (clearIndices.size < 3) clearIndices.add(Math.floor(Math.random() * total));

    let pixelIndex = 0;
    for (let row = 0; row < gridSize; row += 1) {
      for (let col = 0; col < gridSize; col += 1) {
        if (clearIndices.has(pixelIndex)) {
          pixelIndex += 1;
          continue;
        }

        const pixel = document.createElement("div");
        const isIndigo = Math.random() < 0.5;
        const normalizedPosition = (col + (gridSize - 1 - row)) / ((gridSize - 1) * 2);
        const targetOpacity = 0.5 + normalizedPosition * 0.45;

        pixel.className = `absolute ${isIndigo ? "bg-violet-500/90" : "bg-black/90"}`;
        pixel.style.width = `${pixelSize}%`;
        pixel.style.height = `${pixelSize}%`;
        pixel.style.left = `${col * pixelSize}%`;
        pixel.style.top = `${row * pixelSize}%`;
        pixel.style.opacity = "0";
        pixel.dataset.targetOpacity = `${targetOpacity}`;
        pixel.style.display = "block";
        pixelGrid.appendChild(pixel);
        pixelIndex += 1;
      }
    }

    const pixels = Array.from(pixelGrid.children) as HTMLElement[];
    const animationStepDuration = 0.45;
    const staggerDuration = animationStepDuration / Math.max(pixels.length, 1);
    const tl = gsap.timeline();

    tl.to(card, {
      scale: 0.995,
      duration: 0.2,
      ease: "power2.in",
    });

    tl.to(
      pixels,
      {
        opacity: (_, target) => {
          const el = target as HTMLElement;
          return el.getAttribute("data-target-opacity") || "1";
        },
        duration: 0.45,
        ease: "power2.in",
        stagger: {
          each: staggerDuration,
          from: "random",
        },
      });
    tl.to(
      pixels,
      {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
      },
      `+=${animationStepDuration}`,
    );

    tl.to(
      card,
      {
        scale: 1,
        duration: 0.3,
        ease: "power2.in",
      },
      "<",
    );

    tl.set(pixels, {
      display: "none",
      onComplete: () => {
        pixelGrid.innerHTML = "";
      },
    });
  };

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      id="home"
      className="p-[1.5%] bg-transparent"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <svg width="0" height="0" className="absolute">
        <defs>
          <mask id="heroMask" maskContentUnits="objectBoundingBox">
            <rect width="1" height="1" fill="black" />
            <path
              d="M0 0.1474 V0.9863 C0 0.9938 0.0038 0.9996 0.0085 0.9996 H0.9912 C0.9958 0.9996 1 0.9863 1 0.9863 V0.0581 C1 0.0506 0.9958 0.0444 0.9912 0.0444 H0.9255 C0.9208 0.0444 0.9165 0.0383 0.9165 0.0307 V0.0149 C0.9165 0.0074 0.9132 0.0013 0.9084 0.0013 L0.2060 0.0000 C0.2012 -0.0000 0.1975 0.0061 0.1975 0.0137 V0.0312 C0.1975 0.0387 0.1936 0.0448 0.1889 0.0448 H0.0915 C0.0868 0.0448 0.0830 0.0510 0.0830 0.0585 V0.1201 C0.0830 0.1276 0.0792 0.1337 0.0745 0.1337 H0.0085 C0.0038 0.1337 0 0.1399 0 0.1474 Z"
              fill="white"
            />
          </mask>
        </defs>
      </svg>

      <div className="relative isolate w-full min-h-[calc(100svh-3vh)]">
        <div
          className="absolute inset-0 overflow-hidden rounded-2xl border border-violet-500/20"
          style={{ mask: "url(#heroMask)", WebkitMask: "url(#heroMask)" }}
        >
          <div className="absolute inset-0 mesh-gradient-bg z-0" />
          <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover">
            <source
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/liquid-metal-video_yX6NvjdW-6bLYorR3Ihmlwjivg3pjA978qrSKRU.mp4"
              type="video/mp4"
            />
          </video>

          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/25 via-transparent to-slate-950/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-950/20 to-transparent" />
            <div className="absolute inset-0 [background:radial-gradient(90%_60%_at_10%_70%,rgba(0,0,0,.55)_0%,transparent_70%)]" />
          </div>

          <motion.div className="absolute bottom-6 left-6 right-6 max-w-[min(46rem,92vw)] md:bottom-8 md:left-8 z-10" variants={item}>
            <motion.div
              ref={cardRef}
              onMouseLeave={handleCardLeave}
              className="relative overflow-hidden aksha-glass-dark rounded-2xl p-6 md:p-8 transition-transform duration-500 ease-in hover:scale-[1.01] aksha-will-change"
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="sheen-pass" />
              <div ref={pixelGridRef} className="absolute inset-0 pointer-events-none z-10" />

              <motion.h1 variants={item} className="text-balance text-3xl/tight sm:text-4xl/tight md:text-5xl/tight tracking-tight text-indigo-50">
                Marketing Infrastructure.
                <br />
                <span className="bg-gradient-to-r from-white via-orange-200 to-rose-200 bg-clip-text text-transparent">Built in Layers.</span>
              </motion.h1>
              <motion.p variants={item} className="mt-3 text-sm/6 text-indigo-100/85 max-w-prose">
                Apsara connects your data, personalizes at scale, and automates execution without disrupting your existing stack.
              </motion.p>
              <motion.div variants={item} className="mt-4">
                <LiquidMetalButton label="Schedule Architecture Demo" onClick={() => navigate("/get-started")} />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div variants={item} className="absolute left-[2.2%] top-[4.8%] z-20">
          <div className="rounded-xl border border-violet-400/30 bg-slate-900/40 backdrop-blur px-3 py-2 text-indigo-100 font-semibold tracking-tight">
            ApsaraAI
          </div>
        </motion.div>

        <motion.div variants={item} className="absolute bottom-5 right-6 md:bottom-7 md:right-8 z-20">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-white/90 font-normal">Built with</span>
            <button className="rounded-full border border-white/60 bg-transparent px-3 py-1 text-xs font-bold text-white">Data Layer</button>
            <Plus className="w-3 h-3 text-white stroke-[2.5]" />
            <button className="rounded-full border border-white/60 bg-transparent px-3 py-1 text-xs font-bold text-white">AI Core</button>
            <span className="text-white/90 font-normal">by</span>
            <button className="rounded-full border border-white/60 bg-transparent px-3 py-1 text-xs font-bold text-white">Apsara</button>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Hero;
