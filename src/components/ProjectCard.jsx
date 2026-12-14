import Slideshow from "./Slideshow.jsx";

/*
 * One manifest entry. Everything a skimmer needs is visible without a click:
 *   [ log meta ]  [ title · problem · metric · detail · links ]  [ media ]
 *
 * Optional project fields — the row stays complete without them:
 *   year        e.g. '2025'
 *   stack       [{label: 'Java', icon: BiLogoJava}, {label: 'REST'}]  (icon optional)
 *   metric      { value: '0.45 → 0.97', label: 'Wall-detection F1' }
 *   highlights  ['Short engineering point', ...]
 */
const ProjectCard = ({project, index, featured}) => {
    const buildNo = String(index + 1).padStart(2, "0");
    const {title, tagline, description, year, stack = [], metric, highlights = [], navLinks = [], images = []} = project;

    return (
        <article
            className={`grid grid-cols-1 gap-6 border-t border-black-300 py-10 lg:gap-10 ${
                featured
                    ? "lg:grid-cols-[150px_minmax(0,1fr)_minmax(0,1.35fr)] lg:py-14"
                    : "lg:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)]"
            }`}
        >
            {/* Log meta — build number, year, and the stack as cargo-tag chips */}
            <div className="flex flex-row flex-wrap items-baseline gap-x-4 gap-y-3 lg:flex-col lg:items-start">
                <p className="font-mono text-xs tracking-[0.25em] uppercase text-gold">
                    Build {buildNo}
                    {featured && <span className="block mt-1 text-[10px] tracking-[0.3em] text-white-500">Flagship</span>}
                </p>
                {year && <p className="font-mono text-xs tracking-[0.2em] text-white-500">{year}</p>}
                {stack.length > 0 && (
                    <ul aria-label="Tech stack" className="flex flex-row flex-wrap gap-1.5 lg:flex-col lg:items-start">
                        {stack.map(({label, icon: Icon}) => (
                            <li
                                key={label}
                                className="inline-flex items-center gap-1.5 rounded-md border border-black-300 bg-ink px-2 py-1 font-mono text-[11px] tracking-wide text-white-600"
                            >
                                {Icon && <Icon aria-hidden="true" className="w-5 h-5 shrink-0 text-teal"/>}
                                {label}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* The pitch */}
            <div className="flex flex-col gap-4 min-w-0">
                <h3 className={`font-display font-semibold tracking-tight text-foam ${featured ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}>
                    {title}
                </h3>
                <p className="text-base md:text-lg text-foam/90 leading-snug">{tagline}</p>

                {metric && (
                    <div className="border-l-2 border-gold pl-4 py-1">
                        <p className="font-display text-3xl md:text-4xl font-semibold text-gold leading-none">{metric.value}</p>
                        <p className="mt-2 font-mono text-[11px] tracking-[0.2em] uppercase text-white-500">{metric.label}</p>
                    </div>
                )}

                <p className="text-sm md:text-base text-white-600 leading-relaxed">{description}</p>

                {highlights.length > 0 && (
                    <ul className="space-y-2">
                        {highlights.map((point) => (
                            <li key={point} className="relative pl-5 text-sm md:text-base text-white-600">
                                <span className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full bg-teal/70"/>
                                {point}
                            </li>
                        ))}
                    </ul>
                )}

                {navLinks.length > 0 && (
                    <div className="flex flex-row flex-wrap gap-x-6 gap-y-2 pt-1">
                        {navLinks.map(({href, label}) => (
                            <a
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                className="font-mono text-xs tracking-[0.2em] uppercase text-teal hover:text-foam transition-colors"
                            >
                                {label} <span aria-hidden="true">&#8599;</span>
                            </a>
                        ))}
                    </div>
                )}
            </div>

            {/* Media — inline gallery; no modal, nothing hidden behind a click */}
            <div className="min-w-0 lg:pt-1">
                <Slideshow images={images} title={title}/>
            </div>
        </article>
    );
};

export default ProjectCard;
