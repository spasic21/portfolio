import {useEffect, useRef, useState} from "react";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import profilePic from "../assets/profile-pic.jpg";

// Hero: the career plotted as a course on a nautical chart.

// Ports of call, oldest first. Positions are in the SVG's 1200×700 viewBox.
// Courses are straight legs between ports, the way a navigator plots them.
// Every leg climbs: on a chart "up" reads as progress, so no port sits lower than the last.
const PORTS = [
    {name: "Express Scripts", year: "2018", x: 800, y: 630},
    {name: "Andersen", year: "2019", x: 930, y: 560},
    {name: "Marriott", year: "2021", x: 870, y: 465},
    {name: "Best Buy", year: "2022", x: 990, y: 400},
    {name: "Old Dominion", year: "2022", x: 930, y: 300},
    {name: "Gridbase", year: "2025", x: 1100, y: 170},
];

// Labels sit beside each port; side picked so they don't cross the course or the headline.
const LABEL_SIDE = ["right", "right", "left", "right", "left", "left"];

const COURSE = PORTS.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");

// Depth contours: wobbly closed loops, deterministic so they don't change between renders.
const contour = (cx, cy, r, seed, stretch = 1.7, steps = 96) => {
    const pts = [];
    for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const k = 1
            + 0.12 * Math.sin(3 * a + seed)
            + 0.07 * Math.sin(5 * a + 2 * seed)
            + 0.04 * Math.sin(7 * a + 3 * seed);
        pts.push(`${(cx + Math.cos(a) * r * k * stretch).toFixed(1)} ${(cy + Math.sin(a) * r * k).toFixed(1)}`);
    }
    return `M${pts.join(" L")} Z`;
};

const SHOALS = [
    ...[38, 78, 122, 170, 222].map((r, i) => ({d: contour(250, 130, r, 0.6 + i * 0.35), depth: i})),
    ...[60, 118, 182].map((r, i) => ({d: contour(1180, 690, r, 2.1 + i * 0.4, 1.4), depth: i + 1})),
];

// Where the enlarged photo goes: centred in the part of the page the visitor can actually see.
// innerWidth/innerHeight can't be trusted for this: when anything on the page overflows sideways,
// tablets report a layout area wider and taller than the screen, which pushed the photo off-screen.
const centredBox = () => {
    const vv = window.visualViewport;
    const w = vv?.width ?? document.documentElement.clientWidth;
    const h = vv?.height ?? document.documentElement.clientHeight;
    // 90% of the width on phones, half on bigger screens; never taller than 80% of the screen
    // (phones in landscape) and never larger than the photo itself (675px).
    const size = Math.min(w * (w <= 768 ? 0.9 : 0.5), h * 0.8, 675);
    return {
        width: size,
        height: size,
        left: (vv?.offsetLeft ?? 0) + (w - size) / 2,
        top: (vv?.offsetTop ?? 0) + (h - size) / 2,
    };
};

const Hero = ({ref, onSeeProjects, onContact}) => {
    const chartRef = useRef(null);
    const photoRef = useRef(null);
    const [isZoomed, setIsZoomed] = useState(false);

    // Lift the photo out to the centre of the screen, or put it back. The photo stays position: fixed for
    // the whole animation, so the panel's overflow-hidden can't clip it on the way in or out.
    const toggleZoom = () => {
        const photo = photoRef.current;
        const slot = photo.parentElement.getBoundingClientRect();
        const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.6;
        const tween = {duration, ease: "power2.inOut", overwrite: true};

        if (!isZoomed) {
            gsap.set(photo, {position: "fixed", zIndex: 70, top: slot.top, left: slot.left, width: slot.width, height: slot.height});
            gsap.to(photo, {...tween, ...centredBox()});
        } else {
            // Fly back to wherever the photo's spot is now (the page may have scrolled), then rejoin the layout.
            gsap.to(photo, {
                ...tween,
                top: slot.top, left: slot.left, width: slot.width, height: slot.height,
                onComplete: () => gsap.set(photo, {clearProps: "all"}),
            });
        }

        setIsZoomed((zoomed) => !zoomed);
    };

    // While open: Escape closes the photo, and a resize or rotation re-centres it.
    useEffect(() => {
        if (!isZoomed) return;
        const viewport = window.visualViewport ?? window;
        const onKey = (e) => { if (e.key === "Escape") toggleZoom(); };
        const recentre = () => gsap.set(photoRef.current, centredBox());
        window.addEventListener("keydown", onKey);
        viewport.addEventListener("resize", recentre);
        return () => {
            window.removeEventListener("keydown", onKey);
            viewport.removeEventListener("resize", recentre);
        };
    });

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const reveal = chartRef.current.querySelector(".course-reveal");
            const length = reveal.getTotalLength();

            gsap.timeline({defaults: {ease: "power2.inOut"}, delay: 0.3})
                .fromTo(reveal,
                    {strokeDasharray: length, strokeDashoffset: length},
                    {strokeDashoffset: 0, duration: 2.6})
                // Each port lights up as the course reaches it.
                .from(".port", {scale: 0, opacity: 0, transformOrigin: "center", duration: 0.35, stagger: 2.6 / PORTS.length}, 0.1)
                .from(".port-label", {opacity: 0, duration: 0.4, stagger: 2.6 / PORTS.length}, 0.25);
        });
    }, {scope: chartRef});

    return (
        <section ref={ref} className="c-space my-20 scroll-mt-20">
            <div ref={chartRef} className="relative overflow-hidden rounded-3xl border border-black-300 bg-ink min-h-[560px] md:min-h-[440px] lg:min-h-[540px] xl:min-h-[620px] 2xl:min-h-[700px]">

                <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 1200 700"
                    preserveAspectRatio="xMaxYMid slice"
                    aria-hidden="true"
                >
                    <defs>
                        <mask id="course-mask" maskUnits="userSpaceOnUse">
                            <path className="course-reveal" d={COURSE} fill="none" stroke="white" strokeWidth="8"
                                  strokeLinejoin="round" strokeLinecap="round"/>
                        </mask>
                    </defs>

                    {/* Graticule */}
                    <g stroke="var(--color-black-500)" strokeOpacity="0.28" strokeWidth="1">
                        {Array.from({length: 7}, (_, i) => (
                            <line key={`v${i}`} x1={(i + 1) * 150} y1="0" x2={(i + 1) * 150} y2="700"/>
                        ))}
                        {Array.from({length: 4}, (_, i) => (
                            <line key={`h${i}`} x1="0" y1={(i + 1) * 140} x2="1200" y2={(i + 1) * 140}/>
                        ))}
                    </g>

                    {/* Depth contours */}
                    <g fill="none" stroke="var(--color-black-500)" strokeWidth="1.2">
                        {SHOALS.map(({d, depth}, i) => (
                            <path key={i} d={d} strokeOpacity={0.75 - depth * 0.13}/>
                        ))}
                    </g>

                    {/* The course: a dashed line revealed by the mask as it's "plotted" */}
                    <path d={COURSE} fill="none" stroke="var(--color-gold)" strokeWidth="2"
                          strokeDasharray="10 8" strokeLinejoin="round" mask="url(#course-mask)"/>

                    {PORTS.map((p, i) => {
                        const last = i === PORTS.length - 1;
                        const left = LABEL_SIDE[i] === "left";
                        return (
                            <g key={p.name}>
                                <g className="port">
                                    {last && <circle cx={p.x} cy={p.y} r="13" fill="none" stroke="var(--color-gold)" strokeOpacity="0.5"/>}
                                    <circle cx={p.x} cy={p.y} r={last ? 6 : 4.5} fill="var(--color-gold)"
                                            stroke="var(--color-ink)" strokeWidth="3"/>
                                </g>
                                <text
                                    className="port-label hidden lg:block"
                                    x={p.x + (left ? -18 : 18)}
                                    y={p.y + 5}
                                    textAnchor={left ? "end" : "start"}
                                    fontFamily="var(--font-mono)"
                                    fontSize="14"
                                >
                                    <tspan fill="var(--color-gold)">{p.year}</tspan>
                                    <tspan fill="var(--color-white-600)" dx="8">{p.name}</tspan>
                                </text>
                            </g>
                        );
                    })}
                </svg>

                {/* Keeps the headline legible where it overlaps the chart on narrow screens */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent md:via-ink/50"/>

                {/* No z-index here on purpose: a stacking context would trap the enlarged photo beneath the backdrop. */}
                <div className="relative flex h-full min-h-[560px] md:min-h-0 flex-col justify-end gap-6 p-6 sm:p-10 lg:p-14">
                    <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-end text-foam text-base md:text-lg">
                        {/* The button keeps the photo's spot in the layout while the photo itself is lifted out. */}
                        <button
                            type="button"
                            onClick={toggleZoom}
                            aria-label={isZoomed ? "Close photo" : "Enlarge photo of Aleksandar"}
                            className="relative size-[clamp(4rem,min(15vw,20vh),16rem)] shrink-0 cursor-zoom-in rounded-full"
                        >
                            <img
                                ref={photoRef}
                                src={profilePic}
                                alt=""
                                className={`size-full rounded-full object-cover ring-1 ring-gold/60 ${isZoomed ? "cursor-zoom-out" : ""}`}
                            />
                        </button>
                        <p>Aleksandar Spasic, Software Engineer</p>
                    </div>

                    <h1 className="font-display font-semibold text-foam tracking-tight leading-[1.02] text-[clamp(2.4rem,5.6vw,5.25rem)] max-w-[15ch]">
                        I build backend systems in Java and Python.
                    </h1>

                    <p className="text-white-600 text-base md:text-lg leading-relaxed max-w-[48ch]">
                        Since 2018 I&apos;ve built APIs and data services for freight, retail, healthcare and
                        travel companies. Lately: computer vision, and tools that run on local LLMs.
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                        <button type="button" onClick={onSeeProjects}
                                className="rounded-lg bg-gold px-5 py-3 font-semibold text-abyss transition-transform hover:-translate-y-0.5 cursor-pointer">
                            See Projects
                        </button>
                        <button type="button" onClick={onContact}
                                className="rounded-lg border border-black-500 px-5 py-3 font-semibold text-foam transition-colors hover:border-gold/60 hover:text-gold cursor-pointer">
                            Get in Touch
                        </button>
                    </div>
                </div>
            </div>

            {isZoomed && (
                <div className="fixed inset-0 z-[60] bg-black/80 cursor-zoom-out" onClick={toggleZoom} aria-hidden="true"/>
            )}
        </section>
    );
};

export default Hero;
