import { PROJECT_DESCRIPTIONS } from "./project-descriptions";

export type Project = {
    slug: string;
    title: string;
    role: string;
    description: string;
    highlights: readonly string[];
    tech: readonly string[];
    github: string;
    live: string;
    featured: boolean;
    year: string;
    image: string;
};

type ProjectCore = Omit<Project, "description">;

const projectCoreList: readonly ProjectCore[] = [
    {
        slug: "research-quest-lms",
        title: "Research Quest — Gamified LMS",
        role: "Full-Stack Developer",
        highlights: [
            "Built a gamified LMS for teaching Practical Research with RPG-style quiz battles.",
            "Developed comprehensive teacher dashboards for class administration and analytics.",
            "Designed interactive student interfaces with character levels, XP, and roadmap syllabi.",
            "Integrated an AI Quest Generator to automate research question creation.",
        ],
        tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MySQL", "AI Quest Gen"],
        github: "https://github.com/Anyonyimouse/Research-Quest",
        live: "#",
        featured: true,
        year: "2025",
        image: "/images/projects/research-quest.png",
    },
    {
        slug: "guim-logistics-truck-monitoring",
        title: "GUIM Logistics — Truck Monitoring App",
        role: "Full-Stack Developer",
        highlights: [
            "Built a real-time transport fleet management and scheduling system.",
            "Integrated Google Maps API for live location tracking and route updates.",
            "Designed mobile components for transport scheduling and truck monitoring.",
            "Optimized data sync algorithms to reduce communication overhead.",
        ],
        tech: ["React Native", "TypeScript", "Node.js", "MySQL", "Google Maps API"],
        github: "https://github.com/Anyonyimouse",
        live: "#",
        featured: true,
        year: "2024",
        image: "/images/projects/guim-logistics.png",
    },
    {
        slug: "smart-water-alarm",
        title: "Smart Water Alarm (Arduino)",
        role: "Hardware & Sensor Integration",
        highlights: [
            "Assembled a physical, sensor-driven automatic alert hardware prototype.",
            "Calibrated liquid-level sensors for highly precise water level detection.",
            "Programmed alert logic and warning sirens for real-time status display.",
            "Ensured strict alignment with industrial safety and compliance guidelines.",
        ],
        tech: ["Arduino Prototyping", "C++", "Circuit Diagnostics", "Sensor Integration"],
        github: "https://github.com/Anyonyimouse",
        live: "#",
        featured: true,
        year: "2023",
        image: "/images/projects/water-alarm.png",
    },
    {
        slug: "flipmatch-memory-game",
        title: "FlipMatch Memory Card Game",
        role: "IT Intern",
        highlights: [
            "Built and deployed an interactive web-based memory card application.",
            "Structured clean, modular code components with responsive design principles.",
            "Implemented solid state management patterns using React hooks.",
            "Delivered custom micro-animations for an engaging gaming flow.",
        ],
        tech: ["React", "JavaScript", "HTML5", "CSS3", "State Management"],
        github: "https://github.com/Anyonyimouse/Flip-Match",
        live: "#",
        featured: true,
        year: "2024",
        image: "/images/projects/flipmatch.png",
    },
    {
        slug: "wordpress-portfolio",
        title: "Personal WordPress Portfolio",
        role: "WordPress Developer",
        highlights: [
            "Designed, launched, and customized a personal portfolio website.",
            "Applied dynamic component styling for mobile and desktop screens.",
            "Configured Elementor layout widgets and mobile navigation templates.",
            "Optimized page load speed and implemented SEO foundations.",
        ],
        tech: ["WordPress", "Elementor", "CSS3", "Mobile Optimization", "SEO"],
        github: "https://github.com/Anyonyimouse",
        live: "#",
        featured: true,
        year: "2024",
        image: "/images/projects/portfolio-v1.png",
    },
];

function attachDescription(core: ProjectCore): Project {
    const description = PROJECT_DESCRIPTIONS[core.slug];
    if (description === undefined) {
        throw new Error(`Missing PROJECT_DESCRIPTIONS entry for slug: ${core.slug}`);
    }
    return { ...core, description };
}

export const projects: readonly Project[] = projectCoreList.map(attachDescription);

export const getProjectBySlug = (slug: string): Project | null => {
    return projects.find((project) => project.slug === slug) ?? null;
};
