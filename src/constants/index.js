import {
    BiLogoJava,
    BiLogoReact,
    BiLogoRedux,
    BiLogoTailwindCss
} from "react-icons/bi";
import {SiPython, SiOllama, SiSqlite, SiFastapi} from "react-icons/si";

import pokemonGameGif1 from "../assets/pokemonGameGif1-720p.mp4";
import pokemonGameGif2 from "../assets/pokemonGameGif2.mp4";
import pokemonGameImage1 from "../assets/pokemonGameImage1.png";
import jobScraperImage1 from "../assets/jobScraperImage1.png";
import jobScraperImage2 from "../assets/jobScraperImage2.png";
import jobScraperImage3 from "../assets/jobScraperImage3.png";

import spotifyCloneImage1 from "../assets/spotifyCloneImage1.png";
import spotifyCloneImage2 from "../assets/spotifyCloneImage2.png";
import spotifyCloneImage3 from "../assets/spotifyCloneImage3.png";


import gridbaseLogo from "../assets/gridbase_logo.png";
import oldDominionFreightLineLogo from "../assets/old_dominion_freight_line_logo.png";
import bestBuyLogo from "../assets/best_buy_logo.png";
import marriottVacationsWorldwideLogo from "../assets/marriott_vacations_worldwide_logo.png";
import andersenWindowsLogo from "../assets/andersen_windows_logo.png";
import expressScriptsLogo from "../assets/express_scripts_logo.png";

export const navLinks = [
    { id: 1, name: 'Home' },
    { id: 2, name: 'Projects' },
    { id: 3, name: 'Work' },
    { id: 4, name: 'Contact' },
];

export const personalProjects = [
    {
        title: 'Job Scraper',
        tagline: 'A self-hosted job aggregator: nine scrapers, a FastAPI backend, and a local LLM that reads the postings for me.',
        description: 'A FastAPI backend scrapes various job boards into SQLite, closes postings when they come down, ' +
            'and filters the rest to the 5,000+ roles that match my interests. A local LLM (Ollama, with output constrained to Pydantic schemas) turns freeform ' +
            '"Who is Hiring" comments into structured listings, summarizes postings, drafts outreach emails and cover letters based on my resume and job description. ' +
            'A React frontend filters, sorts, and tracks applications. Everything runs locally, with no paid APIs.',
        navLinks: [
            {href: 'https://github.com/spasic21/job-scraper', label: 'Source'}
        ],
        stack: [
            {label: 'Python', icon: SiPython},
            {label: 'FastAPI', icon: SiFastapi},
            {label: 'React', icon: BiLogoReact},
            {label: 'Ollama', icon: SiOllama},
            {label: 'SQLite', icon: SiSqlite},
        ],
        metric: {value: '~12,000', label: 'Postings indexed · 1,300+ companies'},
        images: [
            jobScraperImage1,
            jobScraperImage2,
            jobScraperImage3
        ]
    },
    {
        title: 'Java Pokemon Game',
        tagline: 'A turn-based RPG engine built from scratch in Java — no game frameworks.',
        description: 'A Java turn-based RPG inspired by classic Pokémon mechanics. ' +
            'Features include AI battles, type-based attacks, health management, and a custom game loop. All built without external engines. ' +
            'Demonstrates strong object-oriented design and Java GUI development. Instructions are on GitHub.',
        navLinks: [
            {href: 'https://github.com/spasic21/PokemonClone', label: 'Source'},
            {href: 'https://github.com/spasic21/PokemonClone/releases/download/v1.0/PokemonClone.jar', label: 'Download .jar'}
        ],
        stack: [
            {label: 'Java', icon: BiLogoJava},
            {label: 'Swing'},
            {label: 'Custom game loop'}
        ],
        images: [
            pokemonGameGif1,
            pokemonGameGif2,
            pokemonGameImage1
        ]
    },
    {
        title: 'Music Player App',
        tagline: 'A Spotify-style streaming client in React, Redux & Tailwind.',
        description: 'Built a Spotify-style music player using React, Tailwind CSS, and Redux, integrated with a custom proxy server to fetch and stream music from the Deezer API. ' +
            'Features include track browsing, genre filtering, and responsive playback controls in a sleek, modern UI.',
        navLinks: [
            {href: 'https://github.com/spasic21/react-music-app', label: 'Source'},
            {href: 'https://spasic21.github.io/react-music-app/', label: 'Live site'}
        ],
        stack: [
            {label: 'React', icon: BiLogoReact},
            {label: 'Redux', icon: BiLogoRedux},
            {label: 'Tailwind CSS', icon: BiLogoTailwindCss},
            {label: 'Deezer API'}
        ],
        images: [
            spotifyCloneImage1,
            spotifyCloneImage2,
            spotifyCloneImage3,
        ]
    }
];

// Mirrors the resume word for word: keep titles and dates identical to it.
export const workExperiences = [
    {
        id: 1,
        name: "Gridbase",
        position: "Software Engineer",
        duration: "Oct 2025 – Jun 2026",
        location: "Minneapolis, MN",
        responsibilities: [
            "Built geospatial and indoor wayfinding features in Go and TypeScript for a facility management platform, ramping up on a new stack to meet accelerated business deadlines.",
            "Shipped financial analytics for assets and inventory items on the platform.",
            "Used AI-assisted development (Claude Code) to speed delivery, reviewing all generated code for correctness, edge cases, and production readiness before deployment.",
            "Worked with leadership to define AI-augmented engineering workflows adopted by the development team.",
        ],
        icon: gridbaseLogo,
    },
    {
        id: 2,
        name: "Old Dominion Freight Line",
        position: "Associate Software Engineer",
        duration: "Dec 2022 – Oct 2025",
        location: "Thomasville, NC",
        responsibilities: [
            "Built a Java web service and UI backed by SQL that serves freight line information and route projections, giving operations more accurate trailer arrival estimates.",
            "Led the team's migration from Subversion to GitLab and built GitLab CI/CD pipelines that replaced manual deployments with automated builds and releases.",
            "Tuned back-end Java services to improve reliability and reduce production downtime.",
            "Served in the on-call rotation, triaging and resolving production incidents.",
        ],
        icon: oldDominionFreightLineLogo,
    },
    {
        id: 3,
        name: "Best Buy",
        position: "Software Engineer (Contract)",
        duration: "May 2022 – Nov 2022",
        location: "Minneapolis, MN",
        responsibilities: [
            "Built REST APIs in Java and Spring Boot for Amazon S3 integrations, improving the reliability of data retrieval.",
            "Migrated code repositories from Bitbucket to GitHub, simplifying CI/CD and release workflows.",
            "Wrote unit and integration tests on an Agile/Scrum team to support production deployments.",
        ],
        icon: bestBuyLogo,
    },
    {
        id: 4,
        name: "Marriott Vacations Worldwide",
        position: "Software Engineer (Contract)",
        duration: "Apr 2021 – Apr 2022",
        location: "Orlando, FL",
        responsibilities: [
            "Built Spring Boot REST APIs consumed by React web and mobile applications, improving CMS application performance.",
            "Integrated data pipelines with Jahia CMS and supported WordPress front-end updates.",
        ],
        icon: marriottVacationsWorldwideLogo,
    },
    {
        id: 5,
        name: "Andersen Windows",
        position: "Software Engineer (Contract)",
        duration: "Oct 2019 – Mar 2020",
        location: "Oak Park Heights, MN",
        responsibilities: [
            "Replaced manual Excel macro workflows with a Java Spring Boot application, eliminating repetitive manual data processing.",
            "Improved the performance of complex database queries using Hibernate.",
        ],
        icon: andersenWindowsLogo,
    },
    {
        id: 6,
        name: "Express Scripts",
        position: "Software Engineer (Contract)",
        duration: "Dec 2018 – Jun 2019",
        location: "Bloomington, MN",
        responsibilities: [
            "Redesigned a REST rebate API in Java and Spring Boot, reducing response times.",
            "Added JUnit and Mockito test coverage to previously untested legacy modules.",
        ],
        icon: expressScriptsLogo,
    }
];
