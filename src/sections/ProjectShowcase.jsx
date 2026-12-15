import {personalProjects} from "../constants/index";
import ProjectCard from "../components/ProjectCard";

const ProjectShowcase = ({ref}) => (
    <section ref={ref} className="c-space my-20 scroll-mt-20">
        <div className="w-full text-white-600">
            <p className="eyebrow">Cargo Hold &middot; Things I&rsquo;ve Built</p>
            <h2 className="head-text">Project Showcase</h2>

            <div className="mt-12">
                {personalProjects.map((project, i) => (
                    <ProjectCard key={project.title} project={project} index={i} featured={i === 0}/>
                ))}
            </div>
        </div>
    </section>
);

export default ProjectShowcase;
