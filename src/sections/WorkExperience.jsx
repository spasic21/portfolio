import {workExperiences} from "../constants/index.js";
import WorkCard from "../components/WorkCard.jsx";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import {forwardRef} from "react";

const WorkExperience = forwardRef((props, ref) => {
    useGSAP(() => {
        const mm = gsap.matchMedia();

        // Slide roles in only on larger screens, and only for visitors who haven't asked for
        // reduced motion. If either stops matching (resize, OS setting), GSAP reverts the animation.
        mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
            gsap.utils.toArray(".workText").forEach((text) => {
                // A short slide: starting a full width off to the right (xPercent: 100) made the whole
                // page wider than the screen until every role had scrolled into view.
                gsap.from(text, {
                    opacity: 0,
                    x: 64,
                    duration: 1,
                    ease: "power2.inOut",
                    scrollTrigger: {
                        trigger: text,
                        start: "top 60%"
                    }
                });
            });
        });
    }, []);

    return (
        // overflow-x-clip: even the short slide must never widen the page. Unlike overflow-hidden,
        // clip doesn't turn the section into its own scroll container.
        <section ref={ref} className="c-space my-20 scroll-mt-20 overflow-x-clip">
            <div className="w-full text-white-600">
                <p className="eyebrow">Ship&rsquo;s Log &middot; Ports of Call</p>
                <h2 className="head-text">Work Experience</h2>

                <div className="sm:py-10 py-5 sm:px-5 px-2.5">
                    {workExperiences.map(({id, name, position, duration, responsibilities, icon}) => (
                        <div key={id} className="workText flex gap-5 md:gap-10 xl:gap-20 relative">
                            <WorkCard name={name} position={position} duration={duration} responsibilities={responsibilities} icon={icon} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default WorkExperience;