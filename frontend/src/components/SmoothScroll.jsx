import { useEffect } from 'react';

const nativeScrollSelector =
  'input, textarea, select, [contenteditable="true"], .bracket-scrollbar, [data-native-scroll]';

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getWheelPixels(event) {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

function hasNativeScrollableParent(element) {
  let node = element;

  while (node && node !== document.body && node !== document.documentElement) {
    const styles = window.getComputedStyle(node);
    const canScrollY = /(auto|scroll)/.test(styles.overflowY);

    if (canScrollY && node.scrollHeight > node.clientHeight + 1) {
      return true;
    }

    node = node.parentElement;
  }

  return false;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let frame = 0;
    const easing = 0.34;
    const wheelSpeed = 0.9;
    const trackpadThreshold = 64;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const animate = () => {
      currentY += (targetY - currentY) * easing;

      if (Math.abs(targetY - currentY) < 0.75) {
        currentY = targetY;
        window.scrollTo(0, targetY);
        frame = 0;
        return;
      }

      window.scrollTo(0, currentY);
      frame = window.requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      targetY = window.scrollY;
      currentY = window.scrollY;
    };

    const handleWheel = (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      const eventTarget = event.target instanceof Element ? event.target : null;

      if (
        eventTarget &&
        (eventTarget.closest(nativeScrollSelector) ||
          hasNativeScrollableParent(eventTarget))
      ) {
        return;
      }

      const wheelPixels = getWheelPixels(event);

      if (Math.abs(wheelPixels) < trackpadThreshold) {
        stopAnimation();
        return;
      }

      event.preventDefault();
      targetY = clamp(window.scrollY + wheelPixels * wheelSpeed, 0, maxScroll());

      if (!frame) {
        currentY = window.scrollY;
        frame = window.requestAnimationFrame(animate);
      }
    };

    const handleResize = () => {
      targetY = clamp(targetY, 0, maxScroll());
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('mousedown', stopAnimation, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('mousedown', stopAnimation);
      window.removeEventListener('resize', handleResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
