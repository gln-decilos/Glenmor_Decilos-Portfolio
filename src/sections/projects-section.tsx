import { Link } from "react-router-dom";
import { ArrowUpRightIcon, FolderKanbanIcon } from "lucide-react";
import { projects } from "../data/projects";
import Reveal from "../components/reveal";
import HoverGrid from "../components/hover-grid";

/* ── Hand-drawn doodles (only these are "sketched"; cards stay clean) ──────── */

/** Wobbles every stroke a little so the doodles look drawn by hand. */
function DoodleFilter() {
    return (
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
            <filter id="doodle-rough" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
        </svg>
    );
}

type DoodleKind = "flower" | "flower6" | "daisy" | "squiggle" | "spiral" | "star";

/** One petal as a loose loop; length/width vary so no two petals match. */
const petal = (len: number, wide: number) =>
    `M50 50 C ${50 - wide} ${50 - len * 0.45}, ${50 - wide * 0.7} ${50 - len}, 50 ${50 - len - 2} C ${50 + wide * 0.8} ${50 - len}, ${50 + wide} ${50 - len * 0.45}, 50 50`;

const PETAL_LENGTHS = [38, 34, 40, 33, 37, 41, 35, 39];

function Doodle({ kind, className = "", delay = 0, parallax }: { kind: DoodleKind; className?: string; delay?: number; parallax?: number }) {
    const common = {
        viewBox: "0 0 100 100",
        "aria-hidden": true,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 3.2,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        className: `doodle ${className}`,
        style: { animationDelay: `${delay}s` },
        ...(parallax ? { "data-parallax-y": parallax } : {}),
    };

    if (kind === "flower" || kind === "flower6") {
        const petals = kind === "flower" ? 8 : 6;
        return (
            <svg {...common}>
                {Array.from({ length: petals }).map((_, i) => (
                    <path
                        key={i}
                        d={petal(PETAL_LENGTHS[i % PETAL_LENGTHS.length], 9 + (i % 3))}
                        transform={`rotate(${(360 / petals) * i + (i % 2 ? 2 : -2)} 50 50)`}
                    />
                ))}
                <path d="M43 49 C 43 42, 57 41, 58 50 C 58 58, 44 59, 43 49" />
            </svg>
        );
    }
    if (kind === "daisy") {
        // round, puffy petals around a hollow center
        return (
            <svg {...common}>
                {Array.from({ length: 6 }).map((_, i) => (
                    <path key={i} d="M50 34 C 38 30, 36 12, 50 10 C 64 12, 62 30, 50 34" transform={`rotate(${60 * i + (i % 2 ? 3 : -3)} 50 50)`} />
                ))}
                <path d="M42 50 C 42 41, 58 41, 58 50 C 58 59, 42 59, 42 50" />
                <path d="M47 50 C 47 47, 53 47, 53 50" />
            </svg>
        );
    }
    if (kind === "squiggle")
        return (
            <svg {...common}>
                <path d="M6 52 C 14 28, 26 28, 32 50 S 48 74, 56 50 S 74 26, 82 50 S 92 66, 95 48" />
            </svg>
        );
    if (kind === "spiral")
        return (
            <svg {...common}>
                <path d="M50 50 C 50 44, 58 44, 58 52 C 58 62, 42 64, 40 50 C 38 34, 62 28, 68 48 C 74 70, 40 78, 30 52 C 22 28, 56 14, 76 32 C 90 44, 86 66, 72 76" />
            </svg>
        );
    return (
        <svg {...common}>
            <path d="M50 9 L61 37 L91 40 L68 59 L76 90 L50 73 L24 90 L32 59 L9 40 L39 37 Z" />
        </svg>
    );
}

/** Small project logos shown on the card's top-right. Add / swap files here. */
const PROJECT_LOGOS: Record<string, string> = {
    livelihub: "/logo-designs/livelihub-logo.png",
    moneypulse: "/logo-designs/moneypulse-logo.png",
    pawcheck: "/logo-designs/pawcheck-logo.png",
    readbee: "/logo-designs/readbee-logo.png",
    // wress: "/logo-designs/wress-logo.png", // no WRESS logo yet, shows its initials
};

const LIME = "text-[#6B9309] dark:text-[#AFCB63]";
const GOLD = "text-[#9B8E2F] dark:text-[#D9C95A]";

export default function ProjectsSection() {
    return (
        <section id="projects" className="relative isolate scroll-m-28 overflow-x-clip py-12 sm:py-16 lg:py-20">
            <HoverGrid />
            <DoodleFilter />

            <div className="section-shell relative">
                {/* Soft glows sit behind the glass cards so the blur is visible */}
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-40 h-72 w-72 -translate-x-[120%] rounded-full bg-[#AFCB63]/25 blur-3xl dark:bg-[#AFCB63]/12" />
                <div aria-hidden="true" className="pointer-events-none absolute right-1/2 top-[55%] h-72 w-72 translate-x-[130%] rounded-full bg-[#C9B94A]/20 blur-3xl dark:bg-[#C9B94A]/10" />

                {/* Hand-drawn doodles beside the cards (wide screens only) */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
                    <Doodle kind="flower" delay={0} parallax={-60} className={`absolute -left-8 -top-8 size-24 ${LIME}`} />
                    <Doodle kind="daisy" delay={0.6} parallax={70} className={`absolute -right-6 top-[6%] size-24 rotate-12 ${GOLD}`} />
                    <Doodle kind="squiggle" delay={2} parallax={-45} className={`absolute left-0 top-[34%] h-12 w-24 ${LIME}`} />
                    <Doodle kind="star" delay={0.9} parallax={55} className={`absolute right-2 top-[44%] size-10 -rotate-6 ${LIME}`} />
                    <Doodle kind="spiral" delay={1.6} parallax={-65} className={`absolute -left-2 top-[70%] size-16 ${GOLD}`} />
                    <Doodle kind="flower6" delay={1.1} parallax={80} className={`absolute -right-5 top-[78%] size-20 rotate-12 ${LIME}`} />
                </div>

                <div className="relative z-10 mx-auto max-w-4xl">
                    {/* ── Title card (same style as About Myself) ──────── */}
                    <Reveal>
                        <div className="projects-title-card">
                            <span className="projects-title-chip">
                                <FolderKanbanIcon className="size-3" />
                                Selected work
                            </span>
                            <h2>A Collection of Projects</h2>
                        </div>
                    </Reveal>

                    {/* ── Glass project cards: all listed, equal height, no pagination ── */}
                    <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5">
                        {projects.map((project, index) => {
                            const detailHref = `/projects/${project.slug}`;
                            const tags = project.tags ?? [];
                            const name = project.shortTitle ?? project.title;

                            return (
                                <Reveal key={project.slug} variant={index % 2 === 0 ? "left" : "right"}>
                                    <article className="work-card group">
                                        <Link to={detailHref} aria-label={`Open ${name}`} className="work-card-media">
                                            {project.image ? (
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    loading="lazy"
                                                    decoding="async"
                                                    data-parallax-fill=".08"
                                                    className="parallax-fill absolute inset-0 h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 grid place-items-center text-sm text-zinc-400">
                                                    No preview available
                                                </div>
                                            )}
                                        </Link>

                                        <div className="work-card-body">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0">
                                                    <h3 className="work-card-title">{name}</h3>
                                                    <p className="accent-heading mt-1 truncate text-sm font-extrabold uppercase tracking-wide">
                                                        {project.category}
                                                        {project.year && (
                                                            <span className="ml-2 font-mono text-[0.68rem] font-medium tracking-[0.1em] text-zinc-500 dark:text-[#EFEDE6]/50">
                                                                · {project.year}
                                                            </span>
                                                        )}
                                                    </p>
                                                </div>
                                                <Link to={detailHref} aria-label={`${name} logo — open case study`} className="work-card-logo">
                                                    {PROJECT_LOGOS[project.slug] ? (
                                                        <img src={PROJECT_LOGOS[project.slug]} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
                                                    ) : (
                                                        <span aria-hidden="true">{name.slice(0, 2)}</span>
                                                    )}
                                                </Link>
                                            </div>

                                            {project.description && <p className="work-card-desc">{project.description}</p>}

                                            {tags.length > 0 && (
                                                <div className="mt-3.5 flex flex-wrap gap-1.5">
                                                    {tags.slice(0, 5).map((tag) => (
                                                        <span key={tag} className="work-card-tag">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="mt-auto pt-4">
                                                <Link to={detailHref} className="work-card-cta group/cta">
                                                    View case study
                                                    <ArrowUpRightIcon className="size-3.5 transition-transform duration-200 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
