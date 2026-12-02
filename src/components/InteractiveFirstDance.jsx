import React, { useRef, useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Interactive Islamic Nikah Centerpiece — "A Moment of Forever"
 * Replaces the couple dance portrait inside the Grand Moorish Archway with
 * an interactive glowing golden Masjid dome & minarets silhouette, crescent moon (Hilal),
 * swaying golden Fanous lanterns, rising golden Noor star particles, and animated
 * Arabic Nikah Dua calligraphy ("Barakallahu Lakuma").
 */
const InteractiveFirstDance = () => {
  const containerRef = useRef(null);
  const particlesCanvasRef = useRef(null);
  const burstRef = useRef(0);
  const [isBlessed, setIsBlessed] = useState(false);

  // Interactive twinkling stars & rising golden Noor particle system inside the arch
  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Rising golden Noor specks
    const particles = Array.from({ length: 38 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.1 + 0.7,
      speedY: -(Math.random() * 0.42 + 0.14),
      speedX: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.65 + 0.2,
      pulse: Math.random() * Math.PI * 2,
    }));

    // Static twinkling sky stars in the upper dome vault
    const stars = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.52),
      radius: Math.random() * 1.4 + 0.5,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.025 + 0.012,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const boost = burstRef.current;
      if (burstRef.current > 0) {
        burstRef.current = Math.max(0, burstRef.current - 0.015);
      }

      // Draw twinkling sky stars
      for (let s of stars) {
        s.phase += s.speed;
        const starAlpha = Math.min(1, (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase))) + boost * 0.4);
        ctx.fillStyle = `rgba(252, 246, 186, ${starAlpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius + boost * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw rising golden Noor particles
      for (let p of particles) {
        p.y += p.speedY * (1 + boost * 2.2);
        p.x += p.speedX;
        p.pulse += 0.03;

        if (p.y < 0) {
          p.y = height + 5;
          p.x = Math.random() * width;
        }

        const currentAlpha = Math.min(1, p.alpha * (0.6 + 0.4 * Math.sin(p.pulse)) + boost * 0.35);
        ctx.fillStyle = `rgba(232, 200, 104, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleIlluminate = () => {
    burstRef.current = 1;
    setIsBlessed((prev) => !prev);
  };

  return (
    <section
      ref={containerRef}
      className="relative py-12 sm:py-20 px-3 sm:px-4 max-w-4xl mx-auto text-center select-none"
    >
      {/* Section Header */}
      <div className="mb-8 sm:mb-12">
        <p className="font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.35em] text-gold-accent mb-1.5 sm:mb-2">
          A MOMENT OF FOREVER
        </p>
        <h3 className="font-cinzel text-2xl sm:text-4xl text-gold-foil mb-2 sm:mb-3">
          &ldquo;Written in the Heavens&rdquo;
        </h3>
        <p className="font-cormorant italic text-sm sm:text-lg text-parchment/75 max-w-lg mx-auto">
          Two hearts united in faith, serenity, and the timeless grace of Nikah
        </p>
      </div>

      {/* Grand Moorish Islamic Archway Card */}
      <div className="relative max-w-md sm:max-w-lg mx-auto">
        <div
          onClick={handleIlluminate}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleIlluminate();
            }
          }}
          aria-label="Tap to illuminate the Nikah blessing archway"
          className={`relative w-full h-[495px] sm:h-[570px] cursor-pointer rounded-t-[140px] sm:rounded-t-[200px] rounded-b-2xl sm:rounded-b-3xl bg-gradient-to-b from-[#04120D] via-[#082118] to-[#030A07] border sm:border-2 transition-all duration-700 flex flex-col items-center justify-between overflow-hidden group ${
            isBlessed
              ? 'border-gold-accent shadow-gold-glow-lg'
              : 'border-gold-primary/60 shadow-gold-glow'
          }`}
        >
          {/* Inner Moorish Arch Filigree Line */}
          <div className="pointer-events-none absolute inset-2 sm:inset-3 rounded-t-[132px] sm:rounded-t-[188px] rounded-b-xl sm:rounded-b-2xl border border-gold-primary/30" />

          {/* Subtle Islamic Geometric Halo Behind Dome */}
          <div
            className={`pointer-events-none absolute top-[22%] left-1/2 -translate-x-1/2 w-[260px] sm:w-[320px] h-[260px] sm:h-[320px] rounded-full transition-opacity duration-700 ${
              isBlessed ? 'opacity-90' : 'opacity-55'
            }`}
            style={{
              background:
                'radial-gradient(circle, rgba(212, 175, 55, 0.24) 0%, rgba(212, 175, 55, 0.08) 45%, transparent 72%)',
            }}
          />

          {/* Interactive Starry Night & Rising Golden Noor Canvas */}
          <canvas
            ref={particlesCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
          />

          {/* Hanging Swaying Golden Fanous Lanterns (Left & Right) */}
          <div className="pointer-events-none absolute top-14 sm:top-20 left-8 sm:left-14 z-10 animate-lantern-sway">
            <svg width="26" height="74" viewBox="0 0 26 74" fill="none">
              <line x1="13" y1="0" x2="13" y2="30" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.65" />
              <path d="M9 30 L17 30 L20 37 L6 37 Z" stroke="#D4AF37" strokeWidth="1.1" fill="rgba(212,175,55,0.18)" />
              <rect x="7" y="37" width="12" height="22" rx="2" stroke="#E8C868" strokeWidth="1.2" fill="rgba(252,246,186,0.14)" />
              <ellipse cx="13" cy="48" rx="3" ry="5" fill="#FCF6BA" fillOpacity={isBlessed ? '0.85' : '0.55'} />
              <path d="M6 59 L20 59 L13 68 Z" stroke="#D4AF37" strokeWidth="1.1" fill="rgba(212,175,55,0.22)" />
            </svg>
          </div>
          <div className="pointer-events-none absolute top-14 sm:top-20 right-8 sm:right-14 z-10 animate-lantern-sway-delayed">
            <svg width="26" height="74" viewBox="0 0 26 74" fill="none">
              <line x1="13" y1="0" x2="13" y2="26" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.65" />
              <path d="M9 26 L17 26 L20 33 L6 33 Z" stroke="#D4AF37" strokeWidth="1.1" fill="rgba(212,175,55,0.18)" />
              <rect x="7" y="33" width="12" height="22" rx="2" stroke="#E8C868" strokeWidth="1.2" fill="rgba(252,246,186,0.14)" />
              <ellipse cx="13" cy="44" rx="3" ry="5" fill="#FCF6BA" fillOpacity={isBlessed ? '0.85' : '0.55'} />
              <path d="M6 55 L20 55 L13 64 Z" stroke="#D4AF37" strokeWidth="1.1" fill="rgba(212,175,55,0.22)" />
            </svg>
          </div>

          {/* Top Celestial Zone: Glowing Crescent Moon (Hilal) & Rub el Hizb Eight-Pointed Star */}
          <div className="relative z-10 pt-8 sm:pt-11 px-6 flex flex-col items-center">
            <div className="relative flex items-center justify-center mb-3 sm:mb-4 animate-noor-shimmer">
              {/* Outer Geometric Rub el Hizb (8-Pointed Islamic Star) */}
              <svg
                width="68"
                height="68"
                viewBox="0 0 80 80"
                fill="none"
                className="drop-shadow-[0_0_16px_rgba(212,175,55,0.55)]"
              >
                <rect
                  x="19"
                  y="19"
                  width="42"
                  height="42"
                  stroke="#D4AF37"
                  strokeWidth="1.1"
                  strokeOpacity="0.45"
                />
                <rect
                  x="19"
                  y="19"
                  width="42"
                  height="42"
                  transform="rotate(45 40 40)"
                  stroke="#D4AF37"
                  strokeWidth="1.1"
                  strokeOpacity="0.45"
                />
                {/* Luminous Crescent Moon (Hilal) */}
                <path
                  d="M44 24 C34.5 24 27 31.5 27 41 C27 50.5 34.5 58 44 58 C38.5 55.2 35.2 48.6 35.2 41 C35.2 33.4 38.5 26.8 44 24 Z"
                  fill="url(#crescentGold)"
                />
                {/* Five-pointed star inside crescent */}
                <path
                  d="M48 35 L49.4 38.4 L53 38.7 L50.2 41.1 L51.1 44.6 L48 42.7 L44.9 44.6 L45.8 41.1 L43 38.7 L46.6 38.4 Z"
                  fill="#FCF6BA"
                />
                <defs>
                  <linearGradient id="crescentGold" x1="27" y1="24" x2="46" y2="58" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FCF6BA" />
                    <stop offset="50%" stopColor="#D4AF7A" />
                    <stop offset="100%" stopColor="#BF953F" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Animated Arabic Nikah Blessing Calligraphy (Prophetic Dua) */}
            <p
              dir="rtl"
              lang="ar"
              className={`font-amiri text-xl sm:text-[26px] leading-relaxed tracking-normal transition-all duration-700 ${
                isBlessed
                  ? 'text-[#FCF6BA] drop-shadow-[0_0_14px_rgba(252,246,186,0.65)]'
                  : 'text-gold-foil drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]'
              }`}
            >
              بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
            </p>

            {/* English Translation & Quranic Reflection */}
            <p className="mt-2 font-cormorant italic text-xs sm:text-[15px] text-parchment/85 max-w-xs sm:max-w-sm leading-snug">
              &ldquo;May Allah bless you both and unite you together in goodness&rdquo;
            </p>
            <p className="mt-1 font-montserrat text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-gold-primary/80">
              {isBlessed ? '✦ Ameen • Surah Ar-Rum 30:21 ✦' : 'Nikah Blessing • Shaheer & Nidha'}
            </p>

            {/* Interactive Tap-to-Illuminate Blessing Pill */}
            <div className="mt-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-montserrat text-[9px] sm:text-[10px] uppercase tracking-[0.18em] transition-all duration-500 ${
                  isBlessed
                    ? 'border-gold-accent bg-gold-primary/20 text-[#FCF6BA] shadow-gold-glow'
                    : 'border-gold-primary/40 bg-[#061812]/80 text-gold-accent group-hover:border-gold-accent'
                }`}
              >
                <Sparkles className="h-3 w-3 text-gold-accent" strokeWidth={1.5} />
                {isBlessed ? 'Ameen — Light Illuminated' : 'Tap Arch to Say Ameen'}
              </span>
            </div>
          </div>

          {/* Floor Golden Spotlight Glow */}
          <div
            className={`absolute bottom-0 w-full h-44 pointer-events-none z-0 transition-opacity duration-700 ${
              isBlessed ? 'opacity-100' : 'opacity-75'
            }`}
            style={{
              background:
                'radial-gradient(ellipse 75% 50% at 50% 92%, rgba(212, 175, 55, 0.36) 0%, rgba(212, 175, 55, 0.12) 50%, transparent 78%)',
            }}
          />

          {/* Bottom Architectural Centerpiece: Glowing Golden Masjid Dome, Twin Minarets & Courtyard Reflection */}
          <div className="relative z-10 w-full px-3 sm:px-5 pt-2">
            <svg
              viewBox="0 0 420 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto max-h-[205px] sm:max-h-[225px] drop-shadow-[0_8px_24px_rgba(212,175,55,0.22)] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="masjidGoldStroke" x1="210" y1="12" x2="210" y2="185" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FCF6BA" />
                  <stop offset="45%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#8A6621" />
                </linearGradient>
                <linearGradient id="domeFill" x1="210" y1="28" x2="210" y2="178" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(252, 246, 186, 0.24)" />
                  <stop offset="55%" stopColor="rgba(212, 175, 55, 0.10)" />
                  <stop offset="100%" stopColor="rgba(6, 24, 18, 0.85)" />
                </linearGradient>
                <radialGradient id="sanctuaryGlow" cx="50%" cy="65%" r="50%">
                  <stop offset="0%" stopColor={isBlessed ? 'rgba(252, 246, 186, 0.85)' : 'rgba(232, 200, 104, 0.55)'} />
                  <stop offset="100%" stopColor="rgba(212, 175, 55, 0.05)" />
                </radialGradient>
              </defs>

              {/* Crescent Finials on Central Dome & Minarets */}
              <line x1="210" y1="12" x2="210" y2="30" stroke="#FCF6BA" strokeWidth="1.5" />
              <circle cx="210" cy="11" r="3" fill="#FCF6BA" />
              <line x1="68" y1="24" x2="68" y2="38" stroke="#D4AF37" strokeWidth="1.2" />
              <circle cx="68" cy="23" r="2.2" fill="#E8C868" />
              <line x1="352" y1="24" x2="352" y2="38" stroke="#D4AF37" strokeWidth="1.2" />
              <circle cx="352" cy="23" r="2.2" fill="#E8C868" />

              {/* Left Minaret */}
              <path
                d="M58 178 L60 66 L54 62 L74 62 L76 66 L78 178 Z"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.2"
              />
              {/* Left Minaret Dome */}
              <path
                d="M59 62 C59 48 64 40 68 38 C72 40 77 48 77 62 Z"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.2"
              />
              {/* Left Minaret Balcony */}
              <rect x="53" y="92" width="30" height="4" rx="1.5" stroke="#D4AF37" strokeWidth="1" fill="#082118" />

              {/* Right Minaret */}
              <path
                d="M342 178 L344 66 L338 62 L358 62 L360 66 L362 178 Z"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.2"
              />
              {/* Right Minaret Dome */}
              <path
                d="M343 62 C343 48 348 40 352 38 C356 40 361 48 361 62 Z"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.2"
              />
              {/* Right Minaret Balcony */}
              <rect x="337" y="92" width="30" height="4" rx="1.5" stroke="#D4AF37" strokeWidth="1" fill="#082118" />

              {/* Flanking Side Domes */}
              <path
                d="M108 112 C108 86 126 70 138 66 C150 70 168 86 168 112 Z"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.2"
              />
              <path
                d="M252 112 C252 86 270 70 282 66 C294 70 312 86 312 112 Z"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.2"
              />

              {/* Grand Central Masjid Onion Dome */}
              <path
                d="M150 112 C145 78 175 44 210 30 C245 44 275 78 270 112 Z"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.6"
              />
              {/* Central Dome Ribbed Filigree Lines */}
              <path d="M210 30 C192 55 186 84 188 112" stroke="#D4AF37" strokeWidth="0.7" strokeOpacity="0.45" />
              <path d="M210 30 C228 55 234 84 232 112" stroke="#D4AF37" strokeWidth="0.7" strokeOpacity="0.45" />

              {/* Mosque Facade & Cornice */}
              <rect
                x="92"
                y="112"
                width="236"
                height="66"
                fill="url(#domeFill)"
                stroke="url(#masjidGoldStroke)"
                strokeWidth="1.4"
              />
              <line x1="86" y1="112" x2="334" y2="112" stroke="#FCF6BA" strokeWidth="1.5" />

              {/* Central Illuminated Mihrab Archway */}
              <path
                d="M180 178 L180 146 C180 128 198 120 210 116 C222 120 240 128 240 146 L240 178 Z"
                fill="url(#sanctuaryGlow)"
                stroke="#FCF6BA"
                strokeWidth="1.4"
              />
              {/* Glowing Side Sanctuary Arches */}
              <path
                d="M112 178 L112 152 C112 138 122 132 130 130 C138 132 148 138 148 152 L148 178 Z"
                fill="url(#sanctuaryGlow)"
                stroke="#D4AF37"
                strokeWidth="1.1"
              />
              <path
                d="M272 178 L272 152 C272 138 282 132 290 130 C298 132 308 138 308 152 L308 178 Z"
                fill="url(#sanctuaryGlow)"
                stroke="#D4AF37"
                strokeWidth="1.1"
              />

              {/* Courtyard Reflection & Baseline */}
              <line x1="36" y1="178" x2="384" y2="178" stroke="url(#masjidGoldStroke)" strokeWidth="1.5" />
              <line x1="80" y1="184" x2="340" y2="184" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.45" />
              <line x1="130" y1="190" x2="290" y2="190" stroke="#D4AF37" strokeWidth="0.6" strokeOpacity="0.28" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFirstDance;
