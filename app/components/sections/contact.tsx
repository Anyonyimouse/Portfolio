"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@/app/hooks/useGSAP";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Github, Linkedin, Twitter, ArrowUpRight, Copy, Check } from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const emailRef = useRef<HTMLDivElement>(null);

    const socialLinks = [
        { name: "GitHub", icon: Github, url: "https://github.com/Anyonyimouse" },
        { name: "LinkedIn", icon: Linkedin, url: "#" },
        { name: "Twitter", icon: Twitter, url: "#" }
    ];

    const copyEmail = (e?: React.SyntheticEvent) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        const email = "carljosephberino.business@gmail.com";
        
        try {
            if (navigator.clipboard && window.isSecureContext) {
                void navigator.clipboard.writeText(email);
            } else {
                const textArea = document.createElement("textarea");
                textArea.value = email;
                textArea.style.position = "fixed";
                textArea.style.left = "-999999px";
                textArea.style.top = "-999999px";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                document.execCommand("copy");
                textArea.remove();
            }
        } catch {
            // fallback handled
        }
        
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const containerRef = useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                end: "bottom 80%",
            }
        });

        // Split text reveal effect for header
        tl.from(".contact-header-text", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out"
        });

        // Content reveal
        tl.from(".contact-content", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out"
        }, "-=0.5");

        // Email card animation
        tl.from(".email-card", {
            scale: 0.9,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.2)"
        }, "-=0.6");

        // Hover effect for email card using GSAP
        const emailCard = emailRef.current;
        if (emailCard) {
            emailCard.addEventListener("mouseenter", () => {
                gsap.to(emailCard, { scale: 1.02, duration: 0.3, ease: "power2.out" });
                gsap.to(".email-icon", { x: 5, y: -5, duration: 0.3 }); // slightly move arrow
            });
            emailCard.addEventListener("mouseleave", () => {
                gsap.to(emailCard, { scale: 1, duration: 0.3, ease: "power2.out" });
                gsap.to(".email-icon", { x: 0, y: 0, duration: 0.3 });
            });
        }

    }, []);

    return (
        <section ref={containerRef} id="contact" className="contact-section relative w-full py-32 bg-background overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-foreground/4 blur-[110px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-foreground/3 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    {/* Left Column: Heading & Context */}
                    <div className="space-y-12">
                        <div className="space-y-2 overflow-hidden">
                            <div className="overflow-hidden">
                                <span className="contact-header-text block text-xs uppercase tracking-[0.3em] text-foreground/45 font-medium mb-4">
                                    Contact
                                </span>
                            </div>
                            <div className="overflow-hidden">
                                <h2 className="contact-header-text block text-[clamp(3.5rem,9vw,8rem)] font-black uppercase leading-[0.9] text-foreground">
                                    Let's Work
                                </h2>
                            </div>
                            <div className="overflow-hidden">
                                <h2 className="contact-header-text block text-[clamp(3.5rem,9vw,8rem)] font-black uppercase leading-[0.9] text-foreground/30">
                                    Together
                                </h2>
                            </div>
                        </div>

                        <div className="space-y-8 max-w-md">
                            <p className="contact-content text-lg text-foreground/65 leading-relaxed font-light">
                                Have a project in mind? Looking for a partner to help build your next big idea?
                                I'm always open to discussing new opportunities and challenges.
                            </p>

                            <div className="contact-content flex gap-4" data-blast-controls="1">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        onClick={(e) => {
                                            if (link.url === "#") e.preventDefault();
                                        }}
                                        data-blast-controls="1"
                                        className="group flex items-center justify-center w-12 h-12 rounded-full border border-border bg-muted/30 hover:bg-foreground hover:border-transparent transition-all duration-300 pointer-events-auto"
                                        aria-label={link.name}
                                    >
                                        <link.icon className="w-5 h-5 text-foreground/60 group-hover:text-background transition-colors duration-300" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Email Card */}
                    <div className="w-full h-full flex flex-col justify-center lg:pt-12" data-blast-controls="1">
                        <div
                            ref={emailRef}
                            data-blast-controls="1"
                            onClick={(e) => {
                                // If click wasn't directly on a child link/button, copy email
                                const target = e.target as HTMLElement;
                                if (!target.closest("a") && !target.closest("button")) {
                                    copyEmail(e);
                                }
                            }}
                            className="email-card group relative flex flex-col justify-between w-full min-h-[300px] lg:min-h-[380px] overflow-hidden bg-transparent border-t border-border hover:border-foreground/50 transition-colors duration-500 pt-8 sm:pt-12 pb-6 cursor-pointer pointer-events-auto"
                        >
                            <div className="relative h-full flex flex-col justify-between z-10 px-2 sm:px-0">
                                <div className="flex justify-between items-start">
                                    <div className="p-0">
                                        <Mail className="w-8 h-8 text-foreground/50 group-hover:text-foreground transition-colors duration-500" />
                                    </div>
                                    <a
                                        href="mailto:carljosephberino.business@gmail.com"
                                        data-blast-controls="1"
                                        className="email-icon p-1 text-foreground/35 hover:text-foreground transition-colors pointer-events-auto"
                                        title="Send email"
                                        aria-label="Send email"
                                    >
                                        <ArrowUpRight className="w-8 h-8 text-foreground/35 group-hover:text-foreground group-hover:rotate-45 transition-all duration-300" />
                                    </a>
                                </div>

                                <div className="mt-8">
                                    <span className="text-xs uppercase tracking-[0.2em] text-foreground/45 mb-3 block">Drop me a line</span>
                                    <div
                                        onClick={copyEmail}
                                        data-blast-controls="1"
                                        className="block group/email mb-6 cursor-pointer pointer-events-auto"
                                    >
                                        <h3 className="text-lg sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-black uppercase text-foreground leading-[1.05] break-all sm:break-normal transition-colors group-hover/email:text-foreground/80">
                                            <span>carljosephberino.business</span>
                                            <span className="text-foreground/50">@gmail.com</span>
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-4 flex-wrap" data-blast-controls="1">
                                        <button
                                            type="button"
                                            onClick={copyEmail}
                                            data-blast-controls="1"
                                            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-muted/40 px-4 py-2 text-xs font-mono uppercase tracking-wider text-foreground/70 hover:border-foreground/40 hover:bg-muted hover:text-foreground transition-all cursor-pointer pointer-events-auto"
                                        >
                                            {copied ? (
                                                <>
                                                    <Check className="w-4 h-4 text-emerald-500" />
                                                    <span className="text-emerald-500 font-semibold">Email Copied!</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="w-4 h-4" />
                                                    <span>Copy Address</span>
                                                </>
                                            )}
                                        </button>

                                        <a
                                            href="https://mail.google.com/mail/?view=cm&fs=1&to=carljosephberino.business@gmail.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            data-blast-controls="1"
                                            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-foreground/50 hover:text-foreground transition-colors underline underline-offset-4 decoration-foreground/30 pointer-events-auto"
                                        >
                                            Open in Gmail ↗
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
