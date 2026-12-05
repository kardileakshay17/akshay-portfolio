import { useEffect, useState } from "react";

// Returns the id of the section currently under the navbar.
// Direct scroll handler — accurate even for tall sections.
export default function useScrollSpy(ids, offset = 110) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const update = () => {
      const position = window.scrollY + offset;
      let current = ids[0];

      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= position) current = id;
      });

      // Always highlight the last item when the page is scrolled to the bottom
      const atBottom =
        Math.ceil(window.innerHeight + window.scrollY) >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = ids[ids.length - 1];

      setActive((previous) => (previous === current ? previous : current));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("load", update);
    };
  }, [ids, offset]);

  return active;
}
