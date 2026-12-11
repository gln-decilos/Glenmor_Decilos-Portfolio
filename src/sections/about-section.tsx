import { MailIcon } from "lucide-react";
import Reveal from "../components/reveal";
import HoverGrid from "../components/hover-grid";

const socials = [
    {
        name: "Email",
        href: "mailto:gln.decilos@gmail.com",
        path: null,
    },
    {
        name: "GitHub",
        href: "https://github.com/gln-decilos",
        path: "M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.14c-3.22.7-3.9-1.38-3.9-1.38-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.57-.29-5.28-1.29-5.28-5.74 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.08 11.08 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.82 1.2 1.85 1.2 3.12 0 4.46-2.72 5.45-5.3 5.73.42.36.79 1.07.79 2.16v3.16c0 .31.2.67.8.56A11.5 11.5 0 0 0 12 .5Z",
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/glenmor-decilos-b2977b404/",
        path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z",
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/glenzimore",
        path: "M24 12.07C24 5.43 18.63.06 12 .06S0 5.43 0 12.07c0 6 4.39 10.97 10.13 11.87v-8.4H7.08v-3.47h3.05V9.42c0-3.02 1.79-4.69 4.54-4.69 1.32 0 2.7.24 2.7.24v2.97h-1.52c-1.5 0-1.97.93-1.97 1.88v2.25h3.35l-.54 3.47h-2.81v8.4A12.01 12.01 0 0 0 24 12.07Z",
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/just_glnn/",
        path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.72 1.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7.35a4.65 4.65 0 1 1 0 9.3 4.65 4.65 0 0 1 0-9.3Zm0 2a2.65 2.65 0 1 0 0 5.3 2.65 2.65 0 0 0 0-5.3Z",
    },
];

export default function AboutSection() {
    return (
        <section id="about" className="about-figma-section isolate scroll-m-28">
            <HoverGrid />
            <div className="about-figma-shell">
                <Reveal className="about-portrait-stage">
                    <h2 className="about-back-title" aria-label="Glenmor A. Decilos">
                        <span>GLENMOR A.</span>
                        <span>DECILOS</span>
                    </h2>

                    <div className="about-arch" aria-hidden="true" />
                    <svg
                        className="about-orbit-lines"
                        viewBox="0 0 1000 1000"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        {/*
                          Concentric arch duplicates with the center/top section
                          deliberately removed. The left and right strokes stay
                          separate; each outer arch has a shorter visible run.
                        */}
                        <g className="about-orbit-orange">
                            <path d="M 120 815 L 120 665 A 380 355 0 0 1 231.3 414" />
                            <path d="M 768.7 414 A 380 355 0 0 1 880 665 L 880 815" />
                        </g>
                        <g className="about-orbit-lime">
                            <path d="M 100 765 L 100 665 A 400 375 0 0 1 164.5 460.8" />
                            <path d="M 835.5 460.8 A 400 375 0 0 1 900 665 L 900 765" />
                        </g>
                        <g className="about-orbit-muted">
                            <path d="M 80 665 A 420 395 0 0 1 110.6 517" />
                            <path d="M 889.4 517 A 420 395 0 0 1 920 665" />
                        </g>
                    </svg>

                    <img
                        src="/me1.png"
                        alt="Glenmor A. Decilos wearing a black shirt and sunglasses"
                        className="about-feature-portrait"
                    />
                </Reveal>

                <Reveal delay={100} className="about-intro-wrap">
                    <div className="about-intro-card">
                        <h3>ABOUT<br />MYSELF</h3>
                        <p>
                            I am <strong>Glenmor A. Decilos,</strong> a creative professional, skilled at
                            transforming ideas into aesthetically pleasing, creative functional designs and
                            digital experiences. I am passionate about merging art and technology to exceed
                            creative boundaries and achieve both <strong>visual excellence and user satisfaction.</strong>
                        </p>
                    </div>
                </Reveal>

                <Reveal delay={180} className="about-tools-wrap">
                    <div className="about-tools" aria-label="Social links">
                        {socials.map((social) => {
                            const external = !social.href.startsWith("mailto:");
                            return (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target={external ? "_blank" : undefined}
                                    rel={external ? "noreferrer" : undefined}
                                    className="about-tool"
                                    title={social.name}
                                    aria-label={social.name}
                                >
                                    {social.path ? (
                                        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                                            <path d={social.path} />
                                        </svg>
                                    ) : (
                                        <MailIcon aria-hidden="true" />
                                    )}
                                </a>
                            );
                        })}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
