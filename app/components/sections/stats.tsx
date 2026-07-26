"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Wrench,
    Network,
    Settings,
    Cpu,
    Layers,
    ShieldCheck,
    Terminal,
    Binary,
    FileCode,
    Globe,
    LineChart
} from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const techStacks = [
    {
        label: "Web Dev",
        items: [
            { name: "React", icon: "/images/frontend/React.svg" },
            { name: "PHP", icon: "/images/backend/PHP.svg" },
            { name: "JavaScript", icon: "/images/frontend/JavaScript.svg" },
            { name: "TypeScript", icon: "/images/frontend/TypeScript.svg" },
            { name: "Next.js", icon: "/images/frontend/Next.js.svg" },
            { name: "WordPress", lucide: Globe },
            { name: "Tailwind CSS", icon: "/images/frontend/Tailwind CSS.svg" },
        ],
    },
    {
        label: "Backend",
        items: [
            { name: "Node.js", icon: "/images/backend/Node.js.svg" },
            { name: "Express.js", icon: "/images/backend/ExpressJS.svg" },
            { name: "PHP", icon: "/images/backend/PHP.svg" },
        ],
    },
    {
        label: "Database",
        items: [
            { name: "SQL Server", icon: "/images/database/MySQL.svg" },
            { name: "PostgreSQL", icon: "/images/database/PostgresSQL.svg" },

        ],
    },
    {
        label: "Tools",
        items: [
            { name: "Git", icon: "/images/tools/Git.svg" },
            { name: "Docker", icon: "/images/tools/Docker.svg" },
        ],
    },
];

export default function Stats() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            const root = sectionRef.current;
            if (!root) return;

            const leftPanel = root.querySelector<HTMLElement>(".stats-panel-left");
            const rightPanel = root.querySelector<HTMLElement>(".stats-panel-right");

            const statsItems = gsap.utils.toArray<HTMLElement>(".stats-anim", root);
            const techItems = gsap.utils.toArray<HTMLElement>(".tech-anim", root);

            const panels: HTMLElement[] = [leftPanel, rightPanel].filter((el): el is HTMLElement => !!el);

            gsap.set(panels, { autoAlpha: 0, y: 40 });
            gsap.set(statsItems, { autoAlpha: 0, y: 22 });
            gsap.set(techItems, { autoAlpha: 0, y: 26 });

            // One timeline + one ScrollTrigger (no scrub). Previously each .stats-anim / .tech-anim had its
            // own scrubbed trigger (~24 listeners updating every scroll frame -> heavy jank from Marquee/Projects).
            const master = gsap.timeline({ paused: true });

            if (panels.length > 0) {
                master.to(panels, {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.08,
                    ease: "power2.out",
                });
            }

            if (statsItems.length > 0) {
                master.to(
                    statsItems,
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.36,
                        stagger: 0.03,
                        ease: "power2.out",
                    },
                    panels.length > 0 ? "-=0.18" : 0,
                );
            }

            if (techItems.length > 0) {
                master.to(
                    techItems,
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.32,
                        stagger: 0.018,
                        ease: "power2.out",
                    },
                    statsItems.length > 0 ? "-=0.22" : panels.length > 0 ? "-=0.12" : 0,
                );
            }

            ScrollTrigger.create({
                trigger: root,
                start: "top 78%",
                once: true,
                invalidateOnRefresh: true,
                onEnter: () => {
                    master.play(0);
                },
                onRefresh: (self) => {
                    if (self.progress > 0) {
                        master.progress(1);
                    } else {
                        master.pause(0).progress(0);
                    }
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-w-0 overflow-x-clip  bg-background py-12 text-foreground sm:py-16 md:py-20 lg:py-24 xl:py-28"
        >
            <div className="w-full min-w-0 max-w-[min(100%,1920px)] mx-auto px-3 min-[375px]:px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 2xl:px-28">
                <div className="flex min-w-0 flex-col lg:flex-row lg:justify-between lg:items-start gap-8 sm:gap-10 md:gap-12 lg:gap-16 xl:gap-20 2xl:gap-24">
                    {/* Left — About */}
                    <div className="stats-panel-left w-full min-w-0 max-w-full lg:w-[42%] lg:max-w-none xl:w-5/12 space-y-4 sm:space-y-5 md:space-y-6">
                        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                            <span className="stats-anim shrink-0 font-mono text-[9px] uppercase tracking-[0.28em] text-foreground/55 min-[375px]:text-[10px] sm:text-xs sm:tracking-[0.35em]">
                                About
                            </span>
                            <div className="h-px min-w-0 flex-1 bg-border" />
                        </div>

                        <h2 className="stats-anim wrap-anywhere text-[clamp(1.625rem,calc(0.9rem+4.2vw),5rem)] font-black uppercase leading-[0.95] tracking-tight text-foreground">
                            About
                        </h2>
                        <p className="stats-anim max-w-full text-[0.9375rem] leading-relaxed text-foreground/70 wrap-anywhere sm:max-w-lg sm:text-base md:text-lg">
                            Information Technology student with internship experience in web development, IT support, and hardware troubleshooting. Skilled in React, PHP, Python, SQL, and system maintenance.
                        </p>
                        <p className="stats-anim max-w-full text-[0.8125rem] leading-relaxed text-foreground/55 wrap-anywhere sm:max-w-lg sm:text-sm md:text-base">
                            Experienced in developing web applications, supporting technical operations, and resolving hardware and network issues. During my internship at Knowles Training Institute (Humonics Department), I built and deployed the 'FlipMatch' memory card game using React and assisted in maintaining local workstations.
                        </p>
                        <p className="stats-anim max-w-full text-[0.8125rem] leading-relaxed text-foreground/55 wrap-anywhere sm:max-w-lg sm:text-sm md:text-base">
                            Bachelor of Science in Information Technology Graduate at College of Our Lady of Mercy (2022 — 2026), specializing in Web Development,App Development and Network Administration.
                        </p>
                    </div>

                    {/* Right — Tech Stacks */}
                    <div className="stats-panel-right w-full min-w-0 max-w-full lg:w-[58%] lg:max-w-none xl:w-7/12 lg:self-center">
                        <div className="grid gap-6 sm:gap-8 md:gap-10 lg:gap-12">
                            {techStacks.map((group) => (
                                <div
                                    key={group.label}
                                    className="grid min-w-0 grid-cols-1 min-[480px]:grid-cols-12 items-start sm:items-center gap-4 min-[480px]:gap-5 sm:gap-6 md:gap-8"
                                >
                                    <div className="min-w-0 min-[480px]:col-span-12 sm:col-span-4">
                                        <div className="stats-anim wrap-anywhere text-xl font-black uppercase leading-[1.05] tracking-tight text-foreground/45 min-[400px]:text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-4xl 2xl:text-5xl">
                                            {group.label}
                                        </div>
                                    </div>

                                    <div className="min-w-0 min-[480px]:col-span-12 sm:col-span-8">
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 sm:gap-x-3 sm:gap-y-2 md:gap-4">
                                            {group.items.map((item) => (
                                                <div
                                                    key={item.name}
                                                    className="tech-anim flex min-w-0 max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 sm:gap-x-2 sm:gap-y-0 sm:gap-3 pr-1 sm:pr-2 md:pr-3"
                                                    title={item.name}
                                                >
                                                    {item.icon ? (
                                                        <Image
                                                            src={item.icon}
                                                            alt={item.name}
                                                            width={40}
                                                            height={40}
                                                            sizes="(max-width: 400px) 24px, (max-width: 640px) 28px, (max-width: 1024px) 32px, 40px"
                                                            className="opacity-100 size-6 min-[400px]:size-7 sm:size-8 md:size-9 lg:size-10 shrink-0"
                                                        />
                                                    ) : item.lucide ? (
                                                        <item.lucide className="text-foreground/75 size-6 min-[400px]:size-7 sm:size-8 md:size-9 lg:size-10 shrink-0 stroke-[1.5]" />
                                                    ) : null}
                                                    <span className="min-w-0 max-w-full font-mono text-[10px] uppercase leading-snug tracking-wide text-foreground/60 wrap-break-word min-[400px]:text-[11px] sm:text-xs sm:tracking-wider sm:whitespace-nowrap sm:break-normal md:text-sm">
                                                        {item.name}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
