import { useEffect, useRef, useState } from "react";

/**
 * Whether something fixed to the top of the screen should get out of the way: true while
 * scrolling down on a narrow screen (below `breakpoint`), false again on scrolling up, near
 * the top of the page, or on wider screens. Movements of `threshold` pixels or less are
 * ignored, so small jitters don't toggle it.
 */
export function useHideOnScroll({ breakpoint = 768, threshold = 4 } = {}) {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (window.innerWidth >= breakpoint) {
        setHidden(false);
      } else if (currentY <= 8) {
        setHidden(false);
      } else if (currentY > lastScrollY.current + threshold) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - threshold) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [breakpoint, threshold]);

  return hidden;
}
