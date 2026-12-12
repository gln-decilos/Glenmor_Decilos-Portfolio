import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scroll-linked parallax. Elements opt in with data attributes:
 *   data-parallax-y="60"      drifts up to ±60px while crossing the viewport
 *   data-parallax-fill=".07"  moves an image inside its parent by up to 7% of the parent's height
 * The value is written to the --py CSS variable (see index.css).
 */
export default function ScrollEffects() {
    const { pathname } = useLocation();

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let raf = 0;

        const progress = (rect: DOMRect, vh: number) => (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);

        const update = () => {
            raf = 0;
            const vh = window.innerHeight;

            document.querySelectorAll<HTMLElement>("[data-parallax-y]").forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.bottom < -300 || rect.top > vh + 300) return;
                const amount = Number(el.dataset.parallaxY) || 0;
                el.style.setProperty("--py", `${(-progress(rect, vh) * amount).toFixed(1)}px`);
            });

            document.querySelectorAll<HTMLElement>("[data-parallax-fill]").forEach((el) => {
                const parent = el.parentElement;
                if (!parent) return;
                const rect = parent.getBoundingClientRect();
                if (rect.bottom < -300 || rect.top > vh + 300) return;
                const amount = Number(el.dataset.parallaxFill) || 0;
                el.style.setProperty("--py", `${(-progress(rect, vh) * amount * rect.height).toFixed(1)}px`);
            });
        };

        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        update();
        const settle = window.setTimeout(update, 350); // after lazy layout settles

        return () => {
            cancelAnimationFrame(raf);
            window.clearTimeout(settle);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [pathname]);

    return null;
}
