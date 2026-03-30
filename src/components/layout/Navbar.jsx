"use client"

import Button from "@/components/ui/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const nav = [
    { href: "/", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#projects", label: "Projects" },
    { href: "/#experience", label: "Experience" },
    { href: "/editorial", label: "Editorial" },
];

export const Navbar = () => {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [logoError, setLogoError] = useState(false);
    const [hash, setHash] = useState("");

    useEffect(() => {
        // Set hash from window.location
        setHash(typeof window !== "undefined" ? window.location.hash : "");

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (hash) {
            setTimeout(() => {
                const id = hash.replace("#", "");
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            }, 100);
        } else if (pathname === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [hash, pathname]);

    const handleNavClick = (href) => {
        setIsMobileMenuOpen(false);
        if (href.startsWith("/#") && pathname === "/") {
            const elementId = href.substring(2);
            const element = document.getElementById(elementId);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        } else if (href === "/" && pathname === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <header
            className={`place-self-center fixed inset-x-0 top-0 mx-auto max-w-7xl transition-all duration-500 z-50 ${isScrolled || isMobileMenuOpen
                    ? "bg-background/80 backdrop-blur-md border-b border-border py-4"
                    : "bg-transparent py-6" 
                }`}
        >
            <nav className="mx-auto container-responsive flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Logo */}
                <a
                    href="/"
                    className="text-3xl font-bold tracking-tighter hover:text-primary transition-colors duration-300 font-heading flex flex-row items-center gap-2"
                >
                    <span className="text-primary">&lt;</span>
                    <span className="text-foreground">Yash.dev</span>
                    <span className="text-primary">/&gt;</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {nav.map((a, index) => (
                        <a
                            key={index}
                            href={a.href}
                            onClick={() => handleNavClick(a.href)}
                            className={`text-base lg:text-lg font-medium transition-colors duration-300 ${(a.href === "/" && pathname === "/" && !hash) ||
                                    (a.href.startsWith("/#") &&
                                        pathname === "/" &&
                                        hash === a.href.substring(1)) ||
                                    (a.href !== "/" && !a.href.startsWith("/#") && pathname === a.href)
                                    ? "text-primary"
                                    : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            {a.label}
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden md:block">
                    <Button
                        size="sm"
                        className="rounded-full btn-animated"
                        onClick={() => {
                            if (pathname !== "/") {
                                window.location.href = "/#contact";
                            } else {
                                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                            }
                        }}
                    >
                        Contact Me
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-foreground cursor-pointer hover:bg-surface rounded-full transition-colors duration-300"
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    aria-label="Toggle mobile menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full h-[calc(100vh-70px)] bg-background border-b border-border animate-fade-in shadow-2xl overflow-y-auto pb-8">
                    <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
                        {nav.map((a, index) => (
                            <a
                                key={index}
                                href={a.href}
                                onClick={() => handleNavClick(a.href)}
                                className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors duration-300"
                            >
                                {a.label}
                            </a>
                        ))}

                        <Button
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                if (pathname !== "/") {
                                    window.location.href = "/#contact";
                                } else {
                                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                                }
                            }}
                            className="w-full mt-4"
                        >
                            Contact Me
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
};