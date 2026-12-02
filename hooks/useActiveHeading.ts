import { useEffect, useState } from "react";

/**
 * Scroll spy: the id of the last of `ids` whose element has scrolled to within `offset`
 * pixels of the top of the window, or `""` while the page is scrolled less than `offset`
 * (still at its top).
 */
export function useActiveHeading(ids: string[], { offset = 120 } = {}) {
  const [active, setActive] = useState("");
  const key = ids.join("\n");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < offset) return setActive("");
      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) current = id;
        else break;
      }
      setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` stands for `ids`
  }, [key, offset]);

  return active;
}
