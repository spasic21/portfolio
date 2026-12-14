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
    { id: 4, name: 'Tech' },
    { id: 5, name: 'Contact' },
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

export const workExperiences = [
    {
        id: 1,
        name: 'Gridbase',
        position: 'Software Engineer',
        duration: 'October 2025 - June 2026',
        responsibilities: [
            "Directed AI-assisted development (Claude Code) to rapidly implement features in Go and TypeScript, significantly increasing delivery speed to meet business timelines.",
            "Conducted thorough code review of AI-generated code, validating correctness, catching edge cases, and ensuring production readiness before deployment.",
            "Collaborated with leadership to adopt AI-augmented engineering workflows as a means of accelerating feature delivery without sacrificing quality."
        ],
        icon: gridbaseLogo,
    },
    {
        id: 2,
        name: 'Old Dominion Freight Line',
        position: 'Associate Software Engineer',
        duration: 'December 2022 - October 2025',
        responsibilities: [
            "Developed a Java and SQL-based UI and web service for freight line information and route projections, improving trailer time estimation.",
            "Led migration from Subversion to GitLab, implementing CI/CD pipelines to enhance deployment speed.",
            "Optimized back-end services, increasing system reliability and reducing downtime."
        ],
        icon: oldDominionFreightLineLogo,
    },
    {
        id: 3,
        name: 'Best Buy',
        position: 'Software Engineer (Java & Spring Boot)',
        duration: 'May 2022 - November 2022',
        responsibilities: [
            "Developed and maintained RESTful APIs using Java and Spring Boot to streamline data access from Amazon S3, increasing data reliability and operational efficiency.",
            "Led the migration of source code repositories from Bitbucket to GitHub, significantly improving version control workflows and cross-team collaboration.",
            "Collaborated within a cross-functional Agile team to deliver high-quality solutions on schedule, actively participating in sprint planning, code reviews, and daily stand-ups."
        ],
        icon: bestBuyLogo,
    },
    {
        id: 4,
        name: 'Marriott Vacations Worldwide',
        position: 'Back-End Java Developer',
        duration: 'April 2021 - April 2022',
        responsibilities: [
            "Developed Spring Boot REST APIs for seamless integration with React and mobile apps.",
            "Streamlined CMS operations with Jahia, improving front-end data presentation.",
            "Contributed to front-end updates on Vistana’s WordPress platform."
        ],
        icon: marriottVacationsWorldwideLogo,
    },
    {
        id: 5,
        name: 'Andersen Windows',
        position: 'Software Engineer',
        duration: 'October 2019 - March 2020',
        responsibilities: [
            "Modernized legacy processes by replacing Excel macros with a Java Spring Boot application.",
            "Implemented Hibernate for efficient data retrieval, improving performance and accuracy."
        ],
        icon: andersenWindowsLogo,
    },
    {
        id: 6,
        name: 'Express Scripts',
        position: 'Back-End Java Developer',
        duration: 'December 2018 - June 2019',
        responsibilities: [
            "Redesigned Spring Boot REST APIs for the customer rebate application, improving performance.",
            "Optimized data processing using Hibernate for complex Oracle SQL queries.",
            "Strengthened code reliability with JUnit and Mockito unit testing."
        ],
        icon: expressScriptsLogo,
    }
];

export const techStackIcons = [
    {
        name: "Java Developer",
        modelPath: "models/java.glb",
        scale: 1.2,
        rotation: [0, 0, 0]
    },
    {
        name: "React Developer",
        modelPath: "models/react.glb",
        scale: 1,
        rotation: [0, 0, 0]
    },
    {
        name: "Interactive Developer",
        modelPath: "models/three_js.glb",
        scale: 0.05,
        rotation: [0, 0, 0]
    },
    {
        name: "Project Manager",
        modelPath: "models/git.glb",
        scale: 2.8,
        rotation: [0, 0, 0]
    },
]