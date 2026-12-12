import { useEffect, useRef } from "react";

/** Thin gradient bar at the very top that fills as the page is scrolled. */
export default function ScrollProgress() {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let raf = 0;

        const update = () => {
            raf = 0;
            const el = document.documentElement;
            const max = el.scrollHeight - el.clientHeight;
            const progress = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
            barRef.current?.style.setProperty("--p", String(progress));
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        update();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <div className="scroll-progress" aria-hidden="true">
            <div ref={barRef} className="scroll-progress-bar" />
        </div>
    );
}
