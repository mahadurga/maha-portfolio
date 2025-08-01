import { useCallback, useRef } from "react";

export function useScrollAnimation(
  containerRef: React.RefObject<HTMLDivElement>,
  setCurrentSection: (section: number) => void
) {
  const isScrollingRef = useRef(false);

  const scrollToSection = useCallback((sectionIndex: number) => {
    if (!containerRef.current) return;
    
    isScrollingRef.current = true;
    
    const container = containerRef.current;
    const sectionHeight = container.scrollHeight / 8; // 8 sections
    const targetScrollTop = sectionIndex * sectionHeight;
    
    // Smooth scroll with custom easing
    const startScrollTop = container.scrollTop;
    const distance = targetScrollTop - startScrollTop;
    const duration = 1000; // 1 second
    const startTime = performance.now();
    
    const easeOutCubic = (t: number): number => {
      return 1 - Math.pow(1 - t, 3);
    };
    
    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      
      container.scrollTop = startScrollTop + distance * easedProgress;
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        isScrollingRef.current = false;
      }
    };
    
    requestAnimationFrame(animateScroll);
  }, [containerRef]);

  return { scrollToSection };
}
