import {forwardRef} from "react";
import {personalProjects} from "../constants/index";
import ProjectCard from "../components/ProjectCard";

// The cargo manifest — one full-width log entry per build, read top to bottom.
// The first entry is the flagship and gets the larger treatment.
const ProjectShowcase = forwardRef((props, ref) => (
    <section ref={ref} className="c-space my-20 scroll-mt-20">
        <div className="w-full text-white-600">
            <p className="eyebrow">Cargo Hold &middot; Things I&rsquo;ve Built</p>
            <h2 className="head-text">Project Showcase</h2>

            <div className="mt-12 border-b border-black-300">
                {personalProjects.map((project, i) => (
                    <ProjectCard key={project.title} project={project} index={i} featured={i === 0}/>
                ))}
            </div>
        </div>
    </section>
));

export default ProjectShowcase;
