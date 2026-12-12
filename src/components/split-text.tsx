import type { CSSProperties } from "react";

/**
 * Splits text into words that rise out of a mask when the surrounding
 * <Reveal> scrolls into view. `className` styles every word (e.g. a gradient),
 * `start` offsets the stagger so several <SplitText> parts can follow each other.
 */
export default function SplitText({ text, className, start = 0 }: { text: string; className?: string; start?: number }) {
    const words = text.split(/\s+/).filter(Boolean);
    const trailingSpace = /\s$/.test(text);

    return (
        <>
            {words.map((word, i) => (
                <span key={`${word}-${i}`}>
                    <span className="mask-word">
                        <span className={className} style={{ "--i": start + i } as CSSProperties}>
                            {word}
                        </span>
                    </span>
                    {i < words.length - 1 || trailingSpace ? " " : null}
                </span>
            ))}
        </>
    );
}
