import {useEffect, useRef, useState} from "react";
import {RiArrowLeftLine, RiArrowRightLine} from "react-icons/ri";

const isVideo = (path) => path.toLowerCase().endsWith(".mp4");
const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Slideshow = ({images = [], title = "Project"}) => {
    const containerRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loaded, setLoaded] = useState(false);     // ever neared the viewport — media may load
    const [visible, setVisible] = useState(false);   // near the viewport right now
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);

    // Defer media until the entry nears the viewport — the showcase sits below
    // the fold, so this keeps multi-MB videos from competing with the hero.
    // Keep observing afterwards so the auto-advance stops once it scrolls away.
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                setVisible(entry.isIntersecting);
                if (entry.isIntersecting) setLoaded(true);
            },
            {rootMargin: "200px"}
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const current = images[currentIndex];
    const onVideo = current !== undefined && isVideo(current);

    // Auto-advance only while on screen and not being looked at or used (hover / keyboard
    // focus pauses it), never for reduced motion, and never off a video — those loop until
    // the visitor moves on. Resets on manual navigation.
    useEffect(() => {
        if (!visible || hovered || focused || onVideo || images.length < 2 || prefersReducedMotion()) return;
        const timeout = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 8000);
        return () => clearTimeout(timeout);
    }, [currentIndex, images.length, visible, hovered, focused, onVideo]);

    const frame = "relative aspect-video w-full overflow-hidden rounded-2xl border border-black-300 bg-abyss";

    if (images.length === 0) {
        return (
            <div className={`${frame} flex items-center justify-center`}>
                <p className="text-white-600 font-mono text-sm">No screenshots logged</p>
            </div>
        );
    }

    const goTo = (i) => setCurrentIndex((i + images.length) % images.length);
    const slideLabel = `${title} — ${onVideo ? "video" : "screenshot"} ${currentIndex + 1} of ${images.length}`;

    return (
        <div
            ref={containerRef}
            className={frame}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
        >
            {loaded && (onVideo ? (
                <video
                    aria-label={slideLabel}
                    className="w-full h-full object-contain"
                    autoPlay={!prefersReducedMotion()}
                    controls={prefersReducedMotion()}
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    key={current}
                >
                    <source src={current} type="video/mp4"/>
                    Your browser does not support the video tag.
                </video>
            ) : (
                <img
                    src={current}
                    alt={slideLabel}
                    className="w-full h-full object-contain"
                    decoding="async"
                />
            ))}

            {/* Log coordinate — which frame of the record you're viewing */}
            <span className="absolute top-3 left-3 font-mono text-[11px] tracking-[0.2em] text-foam/80 bg-abyss/70 px-2 py-1 rounded">
                {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>

            {images.length > 1 && (
                <>
                    <button
                        aria-label={`Previous ${title} screenshot`}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-ink/80 text-foam p-2 rounded-full hover:bg-foam hover:text-abyss transition-colors cursor-pointer"
                        onClick={() => goTo(currentIndex - 1)}
                    >
                        <RiArrowLeftLine className="w-5 h-5"/>
                    </button>
                    <button
                        aria-label={`Next ${title} screenshot`}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-ink/80 text-foam p-2 rounded-full hover:bg-foam hover:text-abyss transition-colors cursor-pointer"
                        onClick={() => goTo(currentIndex + 1)}
                    >
                        <RiArrowRightLine className="w-5 h-5"/>
                    </button>

                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                aria-label={`Go to ${title} screenshot ${i + 1}`}
                                className={`h-1.5 rounded-full transition-all ${currentIndex === i ? "w-5 bg-foam" : "w-1.5 bg-white-500"}`}
                                onClick={() => goTo(i)}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Slideshow;
