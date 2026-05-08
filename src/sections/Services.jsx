import { BrainCircuit, Database, BookOpen, Layers } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { LetterReveal, ScrollReveal } from "@/components/TextAnimations";

const services = [
    {
        icon: Layers,
        title: "Full Stack Development",
        description: "Building robust, scalable web applications with modern frontend frameworks, backend APIs, and cloud infrastructure. I focus on clean architecture, maintainable code, and seamless UX across the stack.",
    },
    {
        icon: BrainCircuit,
        title: "Generative AI",
        description: "Designing and developing AI-driven applications that leverage the latest advancements in GenAI models. I specialize in building intelligent systems that can automate tasks, assist users, and enhance UX through AI capabilities.",
    },
    {
        icon: Database,
        title: "AI Enabled Applications",
        description: "Integrating AI capabilities into applications to create intelligent, responsive user experiences. I focus on building AI-powered features that can automate, assist, and enhance user interactions across various domains.",
    },
    {
        icon: BookOpen,
        title: "Tech Exploration/Research",
        description: "Exploring emerging technologies and their potential applications in software development and AI. I stay updated with the latest trends and experiment with new tools and frameworks to enhance my skill set.",
    },
];

export const Services = () => {
    return (
        <section id="services" className="section-padding relative overflow-hidden bg-background">
            <div className="container-responsive relative z-10 mx-auto">
                <div className="relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />
                    <div className="text-center mb-8 pt-4">
                        <ScrollReveal>
                            <h3 className="text-lg md:text-xl font-bold text-foreground font-heading">What I Do</h3>
                        </ScrollReveal>
                        <ScrollReveal delay={0.1}>
                            <p className="text-[11px] md:text-xs text-muted-foreground mt-1">Specialized services across the AI and Full-Stack spectrum.</p>
                        </ScrollReveal>
                    </div>

                    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
                        {services.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <Reveal key={idx} delay={0.2 + (idx * 0.1)}>
                                    <div className="bg-white/2 p-6 md:p-8 rounded-3xl border border-white/10 hover:border-primary/3 hover:bg-white/4 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group h-full flex flex-col relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors duration-500" />

                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 text-primary group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 border border-primary/20 shadow-lg shadow-primary/5">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <h4 className="text-lg font-bold mb-2 text-foreground font-heading group-hover:text-primary transition-colors">{item.title}</h4>
                                        <p className="text-sm text-zinc-400 leading-relaxed font-body grow">
                                            {item.description}
                                        </p>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
