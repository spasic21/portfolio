import {useEffect, useRef, useState} from "react";
import {Navbar, Hero, ProjectShowcase, WorkExperience, Contact} from "./sections/sectionIndex";
import SectionDivider from "./components/SectionDivider";
import Footer from "./components/Footer";

const App = () => {
    const heroRef = useRef(null);
    const projectRef = useRef(null);
    const experienceRef = useRef(null);
    const contactRef = useRef(null);

    const [activeSection, setActiveSection] = useState("Home");

    const scrollToSection = (ref) => {
        ref.current?.scrollIntoView({ behavior: "smooth" });
    };

    // A section counts as active once it crosses the middle 10% of the viewport.
    useEffect(() => {
        const sections = {
            Home: heroRef.current,
            Projects: projectRef.current,
            Work: experienceRef.current,
            Contact: contactRef.current,
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.target.dataset.nav) {
                        setActiveSection(entry.target.dataset.nav);
                    }
                });
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
        );

        Object.entries(sections).forEach(([name, el]) => {
            if (el) {
                el.dataset.nav = name;
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
    }, []);

    return (
        <main className="max-w-screen-2xl mx-auto">
            <Navbar
                activeSection={activeSection}
                onNavClick={{
                    Home: () => scrollToSection(heroRef),
                    Projects: () => scrollToSection(projectRef),
                    Work: () => scrollToSection(experienceRef),
                    Contact: () => scrollToSection(contactRef)
                }}
            />

            <Hero
                ref={heroRef}
                onSeeProjects={() => scrollToSection(projectRef)}
                onContact={() => scrollToSection(contactRef)}
            />
            <SectionDivider leg="Leg 01"/>
            <ProjectShowcase ref={projectRef}/>
            <SectionDivider leg="Leg 02"/>
            <WorkExperience ref={experienceRef}/>
            <SectionDivider leg="Leg 03"/>
            <Contact ref={contactRef}/>
            <Footer/>
        </main>
    );
};

export default App;
