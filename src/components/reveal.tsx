import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
    children: ReactNode;
    className?: string;
    delay?: number;
    /**
     * up    – rises with a soft 3D tilt (default)
     * fade  – only fades (use when children animate themselves)
     * scale – grows in from slightly smaller
     * left / right – glides in from the side
     * mask  – a clip-path wipe from top to bottom
     */
    variant?: "up" | "scale" | "left" | "right" | "mask" | "fade";
};

export default function Reveal({ children, className = "", delay = 0, variant = "up" }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        if (typeof IntersectionObserver === "undefined") {
            node.classList.add("is-visible");
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    node.classList.add("is-visible");
                    observer.unobserve(node);
                }
            },
            { threshold: 0.12 },
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            data-variant={variant}
            className={`reveal ${className}`.trim()}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}
