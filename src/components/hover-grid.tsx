import { useEffect, useRef } from "react";

/**
 * Cursor-reactive grid background.
 * Drop it as the first child of a section whose root has `relative isolate`.
 *
 * The glow trails behind the cursor with a small delay, fades in gently,
 * softens toward its outer edge, and fades slowly after the cursor leaves.
 * Colors follow the light/dark theme automatically.
 */

const CELL = 44; // grid cell size in px
const RADIUS = 3.4; // reach of the glow, in cells (outer part fades out)
const FOLLOW_MS = 170; // cursor lag: higher = more delay / smoother
const RISE_MS = 220; // how gently a cell fades in
const FADE_MS = 1800; // how slowly a cell fades out (time constant)

const PALETTE = {
    light: { fill: "27, 29, 26", fillAlpha: 0.028, line: "27, 29, 26", lineAlpha: 0.085 },
    dark: { fill: "217, 231, 167", fillAlpha: 0.04, line: "217, 231, 167", lineAlpha: 0.12 },
};

export default function HoverGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const host = canvas?.parentElement;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !host || !ctx) return;

        let width = 0;
        let height = 0;
        let cols = 0;
        let rows = 0;
        let cells = new Float32Array(0);
        let raf = 0;
        let lastTime = 0;
        let pointer: { x: number; y: number } | null = null; // client coords
        let smooth: { x: number; y: number } | null = null; // delayed position, host coords
        let dark = document.documentElement.classList.contains("dark");

        const resize = () => {
            width = host.clientWidth;
            height = host.clientHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            cols = Math.ceil(width / CELL);
            rows = Math.ceil(height / CELL);
            cells = new Float32Array(cols * rows);
            draw();
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            const colors = dark ? PALETTE.dark : PALETTE.light;
            ctx.lineWidth = 1;
            let active = false;

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const v = cells[r * cols + c];
                    if (v <= 0.01) continue;
                    active = true;
                    const x = c * CELL;
                    const y = r * CELL;
                    ctx.fillStyle = `rgba(${colors.fill}, ${v * colors.fillAlpha})`;
                    ctx.fillRect(x, y, CELL, CELL);
                    ctx.strokeStyle = `rgba(${colors.line}, ${v * colors.lineAlpha})`;
                    ctx.strokeRect(x + 0.5, y + 0.5, CELL, CELL);
                }
            }
            return active;
        };

        const tick = (time: number) => {
            const dt = Math.min(lastTime ? time - lastTime : 16, 64);
            lastTime = time;

            // Where the cursor is inside this section (host coords), if at all.
            let inside = false;
            if (pointer) {
                const rect = host.getBoundingClientRect();
                const px = pointer.x - rect.left;
                const py = pointer.y - rect.top;
                if (px >= 0 && py >= 0 && px <= rect.width && py <= rect.height) {
                    inside = true;
                    if (!smooth) smooth = { x: px, y: py };
                    // Ease toward the real cursor so the glow lags a little.
                    const follow = 1 - Math.exp(-dt / FOLLOW_MS);
                    smooth.x += (px - smooth.x) * follow;
                    smooth.y += (py - smooth.y) * follow;
                }
            }
            if (!inside) smooth = null;

            const rise = 1 - Math.exp(-dt / RISE_MS);
            const decay = Math.exp(-dt / FADE_MS);
            const cx = smooth ? smooth.x / CELL : 0;
            const cy = smooth ? smooth.y / CELL : 0;

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const i = r * cols + c;
                    let target = 0;
                    if (smooth) {
                        const dist = Math.hypot(c + 0.5 - cx, r + 0.5 - cy);
                        if (dist < RADIUS) {
                            const s = 1 - dist / RADIUS;
                            target = s * s * (3 - 2 * s); // smoothstep: soft outer edge
                        }
                    }
                    const v = cells[i];
                    if (v < target) cells[i] = v + (target - v) * rise;
                    else cells[i] = Math.max(target, v * decay);
                }
            }

            const active = draw();
            if (active || inside) {
                raf = requestAnimationFrame(tick);
            } else {
                raf = 0;
                lastTime = 0;
            }
        };

        const start = () => {
            if (!raf) raf = requestAnimationFrame(tick);
        };

        const onMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            pointer = { x: event.clientX, y: event.clientY };
            start();
        };
        const onLeave = () => {
            pointer = null;
        };
        // Keep it reacting while the page scrolls under a still cursor.
        const onScroll = () => {
            if (pointer) start();
        };

        const themeObserver = new MutationObserver(() => {
            dark = document.documentElement.classList.contains("dark");
            draw();
        });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);

        host.addEventListener("pointermove", onMove);
        host.addEventListener("pointerleave", onLeave);
        window.addEventListener("scroll", onScroll, { passive: true });
        resize();

        return () => {
            cancelAnimationFrame(raf);
            themeObserver.disconnect();
            resizeObserver.disconnect();
            host.removeEventListener("pointermove", onMove);
            host.removeEventListener("pointerleave", onLeave);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 -z-10" />;
}
