import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ChevronDown, Play } from 'lucide-react';
import { TradingDashboard } from './TradingDashboard';

gsap.registerPlugin(ScrollTrigger);

export const CinematicHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const bottomPillRef = useRef<HTMLDivElement>(null);
  const screenOnlyRef = useRef<HTMLDivElement>(null);
  const screenInnerRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const handleLaunchDemo = () => {
    const scrollTarget = window.innerHeight * 2.2;
    window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions as {
            isDesktop: boolean;
            reduceMotion: boolean;
          };

          // Center the 1024x533 (1.9212 aspect) user background image at t=0
          gsap.set(sceneRef.current, {
            xPercent: -50,
            yPercent: -50,
            scale: 1,
          });

          if (reduceMotion) {
            gsap.set(screenOnlyRef.current, { opacity: 1, scale: 1 });
            gsap.set([heroTextRef.current, bottomPillRef.current], { opacity: 0 });
            return;
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: '+=380%',
              pin: true,
              scrub: 1.0,
              anticipatePin: 1,
            },
          });

          // STAGE 1 (0 - 15%): Fade out hero headline, CTA & bottom pill
          tl.to(
            heroTextRef.current,
            {
              opacity: 0,
              y: -32,
              duration: 1.4,
              ease: 'power2.inOut',
            },
            0
          ).to(
            bottomPillRef.current,
            {
              opacity: 0,
              y: 16,
              duration: 1.1,
              ease: 'power2.out',
            },
            0
          );

          // STAGE 2 (5 - 28%): Center the photo's laptop screen (53.22%, 60.69%) at viewport center
          tl.to(
            sceneRef.current,
            {
              xPercent: -53.22,
              yPercent: -60.69,
              duration: 2.3,
              ease: 'power1.inOut',
            },
            0.5
          );

          // STAGE 2-3 (5 - 56%): Zoom into the desk until laptop sits fixed on wooden desk (like Image 3)
          tl.to(
            sceneRef.current,
            {
              scale: isDesktop ? 5.4 : 3.6,
              duration: 5.1,
              ease: 'power1.inOut',
            },
            0.5
          );

          // Place ONLY the screen (no fake laptop/keyboard) directly over the photo's laptop screen
          tl.fromTo(
            screenOnlyRef.current,
            {
              scale: isDesktop ? 0.072 : 0.1,
              y: 0,
            },
            {
              scale: isDesktop ? 0.398 : 0.56,
              y: 0,
              duration: 5.1,
              ease: 'power1.inOut',
            },
            0.5
          ).fromTo(
            screenOnlyRef.current,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 1.6,
              ease: 'power1.out',
            },
            1.8
          );

          // STAGE 4 (56 - 86%): Zoom directly into the laptop screen until it fills the viewport
          tl.to(
            sceneRef.current,
            {
              scale: isDesktop ? 14.5 : 9.8,
              duration: 3.0,
              ease: 'power2.inOut',
            },
            5.6
          )
            .to(
              screenOnlyRef.current,
              {
                scale: 1,
                y: 32,
                duration: 3.0,
                ease: 'power2.inOut',
              },
              5.6
            )
            .fromTo(
              screenInnerRef.current,
              {
                width: isDesktop ? 1120 : window.innerWidth * 0.94,
                height: isDesktop ? 700 : window.innerHeight * 0.72,
                borderRadius: '6px',
              },
              {
                width: window.innerWidth,
                height: window.innerHeight - 64,
                borderRadius: '0px',
                duration: 2.4,
                ease: 'power2.inOut',
              },
              6.2
            )
            .fromTo(
              sheenRef.current,
              { opacity: 0.2 },
              { opacity: 0, duration: 1.8, ease: 'power1.out' },
              5.6
            );

          // STAGE 5 (86 - 100%): Brief settle on full-screen EA dashboard before unpinning
          tl.to({}, { duration: 1.4 }, 8.6);
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="terminal"
      className="relative h-screen w-full overflow-hidden bg-[#090d11]"
    >
      {/* LAYER 1: User's Exact Background Image (1024x533 = 1.9212 aspect ratio) */}
      <div
        ref={sceneRef}
        className="absolute left-1/2 top-1/2 will-change-transform"
        style={{
          width: 'max(100vw, 192.12vh)',
          height: 'max(100vh, 52.05vw)',
          transformOrigin: '53.22% 60.69%',
        }}
      >
        <img
          src="/assets/mountain-hero-user.jpg"
          alt="Sunrise over misty mountain valley with wooden desk, black office chair, and laptop"
          className="h-full w-full object-cover"
        />

        {/* Dark Expert Advisor terminal preview placed cleanly inside the laptop screen on 1st view */}
        <div
          className="pointer-events-none absolute overflow-hidden rounded-[2px] bg-[#0a1017] border border-slate-900"
          style={{
            left: '53.22%',
            top: '60.69%',
            width: '5.45%',
            height: '6.45%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="h-full w-full p-[3px] flex flex-col gap-[2px]">
            <div className="h-[15%] w-full bg-[#0f1722] rounded-[1px] flex items-center justify-between px-[2px]">
              <div className="h-[45%] w-[26%] rounded-full bg-teal-400/75" />
              <div className="h-[45%] w-[22%] rounded-[1px] bg-teal-300/45" />
            </div>
            <div className="flex-1 grid grid-cols-3 gap-[2px]">
              <div className="col-span-2 bg-[#070b10] rounded-[1px] overflow-hidden">
                <svg viewBox="0 0 40 24" className="h-full w-full">
                  <polyline
                    fill="none"
                    stroke="#2dd4bf"
                    strokeWidth="1.5"
                    points="2,19 8,16 14,17 20,12 26,13 32,7 38,5"
                  />
                </svg>
              </div>
              <div className="bg-[#0e151f] rounded-[1px]" />
            </div>
            <div className="h-[22%] w-full bg-[#0c121a] rounded-[1px]" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090d11]/45 via-transparent to-[#090d11]/60" />
      </div>

      {/* STAGE 1: Hero Headline & Mercury-style Glass CTA */}
      <div
        ref={heroTextRef}
        className="relative z-20 flex h-full flex-col items-center justify-start pt-24 sm:pt-28 md:pt-32 px-4 text-center will-change-transform"
      >
        <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-[58px] leading-[1.06] drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
          Precision Expert Advisor automation
        </h1>

        <p className="mt-4 max-w-xl text-sm sm:text-base text-slate-100/90 leading-relaxed font-normal drop-shadow-sm">
          Deploy systematic algorithmic strategies across forex, indices, and crypto
          with real-time telemetry and institutional risk controls.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center gap-3 w-full max-w-lg justify-center">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full sm:w-auto flex-1 items-center rounded-full border border-white/25 bg-white/15 p-1 backdrop-blur-xl shadow-2xl"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-white placeholder-white/75 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-teal-300 transition-colors cursor-pointer"
            >
              Get Access
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          <button
            type="button"
            onClick={handleLaunchDemo}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xl hover:bg-white/25 transition-colors cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current text-teal-300" />
            Launch demo
          </button>
        </div>
      </div>

      {/* Bottom Floating Pill + Scroll Cue */}
      <div
        ref={bottomPillRef}
        className="pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2.5 w-full max-w-2xl px-4"
      >
        <div className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-slate-100/90">
          <span>Scroll to enter terminal</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-teal-400" />
        </div>
        <div className="hidden sm:flex items-center justify-center rounded-full border border-white/15 bg-[#090d11]/85 px-6 py-2 text-[11px] text-slate-200 backdrop-blur-md shadow-xl">
          AetherQuant Expert Advisor Engine · Sub-2ms execution · Automated drawdown guardrails.
        </div>
      </div>

      {/* LAYER 2: Screen-Only EA Dashboard placed directly over the background laptop screen -> Full Viewport */}
      <div
        ref={screenOnlyRef}
        className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center opacity-0 will-change-transform"
        style={{ transformOrigin: '50% 50%' }}
      >
        <div
          ref={screenInnerRef}
          className="relative overflow-hidden rounded-[6px] bg-[#0a0f15] shadow-2xl"
          style={{
            width: '1120px',
            height: '700px',
          }}
        >
          <TradingDashboard />
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0"
          />
        </div>
      </div>
    </section>
  );
};
