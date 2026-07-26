/**
 * Long-form project blurbs keyed by slug.
 * Kept separate from the main project list so detail routing and static generation stay predictable.
 */
export const PROJECT_DESCRIPTIONS: Readonly<Record<string, string>> = {
    "research-quest-lms":
        "A gamified Learning Management System designed to help students master Practical Research through interactive RPG-style quiz battles, teacher progress insights, and an AI quest generator.",
    "guim-logistics-truck-monitoring":
        "A real-time transport fleet scheduling and truck location tracking app combining mobile client applications with Google Maps integrations.",
    "smart-water-alarm":
        "A physical, sensor-driven automatic water level monitoring and alarm alert hardware prototype designed for industrial safety and prevention.",
    "flipmatch-memory-game":
        "An interactive memory card matching web application developed using React, featuring responsive design layout principles and clean, reliable state management.",
    "wordpress-portfolio":
        "A custom responsive personal portfolio website designed and deployed using WordPress and Elementor to implement mobile optimizations.",
};

export function getProjectDescription(slug: string): string | undefined {
    return PROJECT_DESCRIPTIONS[slug];
}
