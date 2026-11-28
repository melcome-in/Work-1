import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

import AmbientDust from './components/AmbientDust.jsx';
import RoyalEnvelope from './components/RoyalEnvelope.jsx';
import AudioPlayer from './components/AudioPlayer.jsx';
import ScratchRevealDate from './components/ScratchRevealDate.jsx';
import CountdownTimer from './components/CountdownTimer.jsx';
import InteractiveFirstDance from './components/InteractiveFirstDance.jsx';
import weddingSong from './assets/audio/wedding-song.mp3';

const App = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const audioPlayerRef = useRef(null);
  const mainContentRef = useRef(null);
  const heroSectionRef = useRef(null);

  // Lock page scroll while the 3D envelope is still sealed
  useEffect(() => {
    if (!isEnvelopeOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      if (heroSectionRef.current) {
        gsap.fromTo(
          heroSectionRef.current.querySelectorAll('.hero-reveal'),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.14,
            ease: 'power3.out',
          }
        );
      }
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isEnvelopeOpen]);

  const handleTriggerAudio = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.playSealClick();
      audioPlayerRef.current.startMusic();
    }
  };

  const handleEnvelopeOpenComplete = () => {
    setIsEnvelopeOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-parchment bg-arabesque-pattern selection:bg-gold-primary/30 selection:text-gold-accent">
      {/* Component A: Fullscreen Ambient Golden Dust & Bokeh Canvas */}
      <AmbientDust />

      {/* Component C: Audio Player with uploaded wedding song */}
      <AudioPlayer ref={audioPlayerRef} externalAudioSrc={weddingSong} />

      {/* Component B: 3D Royal Wax Seal Envelope Modal */}
      {!isEnvelopeOpen && (
        <RoyalEnvelope
          onTriggerAudio={handleTriggerAudio}
          onOpenComplete={handleEnvelopeOpenComplete}
        />
      )}

      {/* Full-Page Royal Invitation Layout */}
      <main
        ref={mainContentRef}
        className={`relative z-10 transition-opacity duration-700 ${
          isEnvelopeOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top Ornamental Filigree Banner */}
        <div className="w-full h-2 bg-gradient-to-r from-obsidian via-gold-primary to-obsidian opacity-80" />

        {/* Hero Section: Royal Proclamation & Couple Monogram */}
        <header
          ref={heroSectionRef}
          className="relative pt-14 sm:pt-20 pb-8 sm:pb-16 px-2.5 sm:px-4 max-w-4xl mx-auto text-center"
        >
          {/* Moorish Grand Archway Frame */}
          <div className="relative rounded-t-[80px] xs:rounded-t-[110px] sm:rounded-t-[220px] rounded-b-[28px] sm:rounded-b-3xl bg-gradient-to-b from-emerald-royal/95 via-[#071C15]/95 to-obsidian/95 border border-gold-primary/60 sm:border-2 shadow-gold-glow px-5 sm:px-14 pt-8 sm:pt-20 pb-8 sm:pb-14 overflow-hidden">
            {/* Inner Arch Filigree Line */}
            <div className="pointer-events-none absolute inset-1.5 sm:inset-3 rounded-t-[74px] xs:rounded-t-[104px] sm:rounded-t-[210px] rounded-b-[22px] sm:rounded-b-2xl border border-gold-primary/25" />

            {/* Subtle Mobile Bottom Gold Flourish */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 opacity-60 md:hidden"
            >
              <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-gold-primary/70" />
              <span className="text-gold-primary text-[9px] leading-none">❖</span>
              <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-gold-primary/70" />
            </div>

            {/* Bismillah Calligraphy */}
            <p className="hero-reveal font-amiri text-xl sm:text-4xl text-gold-foil mb-1.5 sm:mb-2 tracking-wide">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <p className="hero-reveal font-cormorant italic text-xs sm:text-lg text-parchment/85 mb-5 sm:mb-8 leading-snug">
              In the name of Allah,
              <br />
              The most Beneficent and the most Merciful
            </p>

            {/* Formal Invitation Text */}
            <p className="hero-reveal font-cormorant text-base sm:text-2xl text-parchment/95 max-w-xl mx-auto leading-relaxed mb-6 sm:mb-8 font-medium px-2">
              We cordially invite your esteemed presence with family on the auspicious occasion of the marriage of our son
            </p>

            {/* Bride & Groom Names */}
            <div className="hero-reveal my-4 sm:my-8">
              {/* Groom */}
              <div className="py-1 sm:py-2">
                <h1 
                  className="font-cinzel text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-bold text-gold-foil tracking-wider leading-tight uppercase"
                  style={{ fontVariantLigatures: 'none' }}
                >
                  Mohammed Shaheer
                </h1>
                <p className="font-cormorant italic text-sm sm:text-xl text-gold-accent mt-1.5 sm:mt-2 font-medium">
                  S/o Mr. Mohammed <span style={{ wordSpacing: '0.15em', margin: '0 0.15em' }}>&amp;</span> Mrs. Shamla Mohammed
                </p>
                <p className="font-montserrat text-[10px] sm:text-sm text-parchment/75 mt-0.5 sm:mt-1 leading-relaxed px-1 sm:px-0">
                  Pathil House, Kollannoor, Eravakkad P.O.
                </p>
              </div>

              {/* With */}
              <div className="flex items-center justify-center gap-3 sm:gap-4 my-3 sm:my-5">
                <span className="w-10 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-gold-primary" />
                <span className="font-cormorant italic text-xl sm:text-4xl text-gold-accent font-normal px-2">
                  With
                </span>
                <span className="w-10 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-gold-primary" />
              </div>

              {/* Bride */}
              <div className="py-1 sm:py-2">
                <h2 
                  className="font-cinzel text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-bold text-gold-foil tracking-wider leading-tight uppercase"
                  style={{ fontVariantLigatures: 'none' }}
                >
                  Fathima Nidha
                </h2>
                <p className="font-cormorant italic text-sm sm:text-xl text-gold-accent mt-1.5 sm:mt-2 font-medium">
                  D/o Mr. C K Sulaiman <span style={{ wordSpacing: '0.15em', margin: '0 0.15em' }}>&amp;</span> Mrs. Safeena Sulaiman
                </p>
                <p className="font-montserrat text-[10px] sm:text-sm text-parchment/75 mt-0.5 sm:mt-1 leading-relaxed px-1 sm:px-0">
                  Changarath Kuttikattil House, Thalakkassery, Kajanagar
                </p>
              </div>
            </div>

            {/* Ornamental Divider */}
            <div className="hero-reveal flex items-center justify-center gap-3 sm:gap-4 my-5 sm:my-8">
              <span className="w-12 sm:w-28 h-[1px] bg-gradient-to-r from-transparent to-gold-primary" />
              <span className="text-gold-primary text-base sm:text-lg">❖</span>
              <span className="w-12 sm:w-28 h-[1px] bg-gradient-to-l from-transparent to-gold-primary" />
            </div>

            {/* Heartfelt Note */}
            <p className="hero-reveal font-cormorant italic text-lg sm:text-2xl text-gold-accent max-w-xl mx-auto leading-relaxed my-5 sm:my-8 font-medium px-2">
              &ldquo;Your presence will make our joy more complete.&rdquo;
            </p>

            {/* Best Wishes & Family Signature */}
            <div className="hero-reveal mt-5 sm:mt-8 pt-4 sm:pt-6 pb-0 sm:pb-4 border-t border-gold-primary/35 max-w-md mx-auto">
              <p className="font-cormorant italic text-sm sm:text-lg text-parchment/80 mb-1 sm:mb-2">
                With love and best wishes from
              </p>
              <p 
                className="font-cinzel text-xs sm:text-lg font-bold text-gold-foil tracking-wider uppercase pb-0 sm:pb-4"
                style={{ fontVariantLigatures: 'none' }}
              >
                Zidan, Haiza, Sheikha <span style={{ wordSpacing: '0.15em', margin: '0 0.15em' }}>&amp;</span> Pathil Family
              </p>
            </div>
          </div>
        </header>

        {/* Component: The Single Interactive Gold Foil Scratch Card for Date & Venue */}
        <ScratchRevealDate />

        {/* Component: Palace Archway Countdown Timer */}
        <CountdownTimer />

        {/* Component: Interactive First Dance "Two Souls, One Rhythm" */}
        <InteractiveFirstDance />

        {/* Ceremonial Footer */}
        <footer className="py-10 sm:py-14 px-3 sm:px-4 border-t border-gold-primary/25 text-center">
          <p className="font-amiri text-xl sm:text-2xl text-gold-foil mb-2">
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="font-cinzel text-base sm:text-lg text-parchment/90 tracking-widest mb-3.5 sm:mb-4">
            SHAHEER &amp; NIDHA
          </p>

          {/* Creator Attribution / Copyright Note */}
          <div className="mt-8 pt-6 border-t border-gold-primary/15 text-center">
            <p className="font-montserrat text-[11px] sm:text-xs text-parchment/65 tracking-wider">
              Need an invitation website like this? DM{' '}
              <a
                href="https://www.instagram.com/melcome.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-accent hover:text-gold-primary underline underline-offset-4 font-semibold transition-colors"
              >
                @melcome.in
              </a>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
