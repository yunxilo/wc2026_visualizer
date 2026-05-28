import { useEffect, useRef } from 'react';
import DashboardPreview from './DashboardPreview';
import StatPill from './StatPill';

export default function HeroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let frame = 0;

    const updateParallax = () => {
      frame = 0;
      const start = section.getBoundingClientRect().top + window.scrollY;
      const progress = Math.min(Math.max((window.scrollY - start) / 635, 0), 1);

      section.style.setProperty('--hero-copy-y', `${progress * -44}px`);
      section.style.setProperty('--hero-copy-opacity', `${1 - progress * 0.16}`);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative -mx-4 scroll-smooth bg-black text-white sm:-mx-6 lg:-mx-8"
    >
      <div className="hero-sticky-layer sticky top-[86px] z-0 h-[635px] bg-black">
        <div className="hero-parallax-copy h-full w-full px-[41px] pt-[146px] max-sm:px-6 max-sm:pt-20">
          <h1 className="max-w-[684px] text-[44px] font-bold leading-[1.12] tracking-normal text-white sm:text-[56px] lg:text-[64px] lg:leading-[79px]">
            Track Your Nation&apos;s Road to the World Cup Final
          </h1>

          <p className="mt-[26px] max-w-[675px] text-[12px] font-normal leading-[17px] tracking-normal text-white sm:text-[14px]">
            Follow every group, fixture, result, and knockout path for FIFA World Cup
            2026 then build your own prediction from the group stage to the final.
          </p>

          <div className="mt-[37px]">
            <StatPill>48 teams • 12 groups • 104 matches</StatPill>
          </div>
        </div>
      </div>

      <div className="hero-scroll-panel relative z-10">
        <DashboardPreview />
      </div>
    </section>
  );
}
