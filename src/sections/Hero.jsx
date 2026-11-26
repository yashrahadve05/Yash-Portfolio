import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Braces,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  Twitter,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

const systemCards = [
  { label: "Intent parser", value: "Ready", icon: Braces, position: "left-4 top-14" },
  { label: "Agent workflow", value: "Running", icon: Bot, position: "right-4 top-14" },
  { label: "Response quality", value: "98.4%", icon: CheckCircle2, position: "bottom-14 left-4" },
  { label: "System status", value: "Online", icon: Sparkles, position: "bottom-14 right-4" },
];

const roles = ["Full-Stack Developer", "Generative AI Engineer", "AI SaaS Builder"];

const Typewriter = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = roles[phraseIndex];
    let delay = 72;
    let nextText = text;
    let nextDeleting = isDeleting;
    let nextIndex = phraseIndex;

    if (!isDeleting && text.length < phrase.length) {
      nextText = phrase.slice(0, text.length + 1);
    } else if (!isDeleting) {
      delay = 1800;
      nextDeleting = true;
    } else if (text.length > 0) {
      delay = 40;
      nextText = text.slice(0, -1);
    } else {
      delay = 280;
      nextDeleting = false;
      nextIndex = (phraseIndex + 1) % roles.length;
    }

    const timeout = window.setTimeout(() => {
      if (nextText !== text) setText(nextText);
      if (nextDeleting !== isDeleting) setIsDeleting(nextDeleting);
      if (nextIndex !== phraseIndex) setPhraseIndex(nextIndex);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isDeleting, phraseIndex, text]);

  return (
    <p className="mb-4 flex min-h-6 justify-center items-center font-mono text-sm font-medium tracking-[0.08em] text-primary sm:text-base">
      <span className="mr-2 text-primary/55">&gt;</span>{text}
      <span aria-hidden="true" className="ml-1 inline-block h-[1.15em] w-0.5 animate-pulse bg-primary" />
    </p>
  );
};

export const Hero = () => {
  const { personalInfo } = portfolioData;

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden border-b border-white/5 px-4 pt-24 pb-16 sm:px-6 lg:pb-20">
      <div className="absolute inset-0 -z-20 bg-[#0b1013]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_38%,rgba(32,178,166,0.14),transparent_25%),radial-gradient(circle_at_18%_78%,rgba(32,178,166,0.08),transparent_23%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:44px_44px]" />

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center justify-items-center gap-12 lg:grid-cols-2 lg:gap-[clamp(2rem,4vw,4rem)]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full min-w-0 max-w-xl flex-col items-center text-center lg:items-start lg:text-left"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-primary uppercase">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_#20b2a6]" />
              Yash Kumar / Available for new projects
            </div>
            <Typewriter />
            <h1 className="max-w-xl text-balance text-4xl leading-[1.05] tracking-[-0.06em] sm:text-5xl lg:text-[clamp(3rem,4.5vw,4rem)]">
              Building Production grade softwares to <span className="text-primary">scale.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-foreground/65 sm:text-[18px]">
              I design and ship AI-powered SaaS, scalable web applications, and reliable APIs from first idea to a product people can use.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(32,178,166,0.24)]">
                View selected work <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="/assets/Yash_Kumar.Resume.pdf" download="Yash_Kumar.Resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/4 px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-primary/50 hover:bg-primary/8 hover:text-primary">
                <Download size={16} /> Download resume
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {[
                { label: "GitHub", href: personalInfo.socials.github, icon: Github },
                { label: "LinkedIn", href: personalInfo.socials.linkedin, icon: Linkedin },
                { label: "X", href: "https://x.com/Yashrahadve05", icon: Twitter },
                { label: "Email", href: `mailto:${personalInfo.email}`, icon: Mail },
              ].map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} aria-label={label} className="inline-flex size-[41px] items-center justify-center rounded-full border border-white/8 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/8 hover:text-primary">
                  <Icon size={18} />
                </a>
              ))}
              <span className="ml-2 hidden text-sm text-muted-foreground sm:inline">Based in Bhopal, India</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[453px]"
          >
            <div className="absolute -inset-8 -z-10 rounded-full bg-primary/20 blur-[70px]" />
            <div className="relative aspect-[1.14/1] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#10171b]/90 p-4 shadow-[0_30px_70px_rgba(0,0,0,0.36)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/8 pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5"><span className="size-2 rounded-full bg-rose-400/80" /><span className="size-2 rounded-full bg-amber-300/80" /><span className="size-2 rounded-full bg-primary" /></div>
                  <span className="ml-1 text-[9px] font-medium tracking-[0.14em] text-muted-foreground uppercase">AI product system</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.12em] text-primary uppercase"><span className="size-1.5 animate-pulse rounded-full bg-primary" />Live</span>
              </div>

              <div className="relative h-[calc(100%-49px)]">
                <div className="absolute left-1/2 top-1/2 flex size-[93px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/35 bg-[#0c1215] shadow-[0_0_45px_rgba(32,178,166,0.17)] sm:size-[101px]">
                  <div className="absolute inset-2 rounded-full border border-white/8" /><Terminal size={22} className="text-primary" />
                </div>
                <div className="absolute left-[18%] top-[30%] h-px w-[30%] origin-right rotate-[34deg] bg-linear-to-r from-transparent to-primary/45" />
                <div className="absolute right-[18%] top-[30%] h-px w-[30%] origin-left -rotate-[34deg] bg-linear-to-l from-transparent to-primary/45" />
                <div className="absolute bottom-[26%] left-[18%] h-px w-[30%] origin-right -rotate-[34deg] bg-linear-to-r from-transparent to-primary/45" />
                <div className="absolute bottom-[26%] right-[18%] h-px w-[30%] origin-left rotate-[34deg] bg-linear-to-l from-transparent to-primary/45" />

                {systemCards.map(({ label, value, icon: Icon, position }, index) => (
                  <motion.div key={label} animate={{ y: [0, index % 2 === 0 ? -3 : 3, 0] }} transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }} className={`absolute ${position} min-w-[109px] rounded-lg border border-white/9 bg-[#0c1215]/95 p-2.5 shadow-lg backdrop-blur-sm sm:min-w-[121px]`}>
                    <div className="flex items-center justify-between gap-2 text-[8px] font-medium tracking-[0.08em] text-muted-foreground uppercase"><span>{label}</span><Icon size={11} className="text-primary" /></div>
                    <p className="mt-1.5 text-xs font-semibold text-foreground sm:text-sm">{value}</p>
                  </motion.div>
                ))}

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between border-t border-white/8 pt-2.5 text-[9px] tracking-[0.08em] text-muted-foreground uppercase"><span>AI workflows</span><span className="text-primary">production-ready</span></div>
              </div>
            </div>

            <div className="absolute -bottom-6 left-3 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121a1f]/95 p-2 pr-3.5 shadow-xl backdrop-blur-xl">
              <img src="/assets/Yash-Hero-Image.jpg" alt="Yash Kumar Rahadve" className="size-10 rounded-lg object-cover object-top" />
              <div><p className="text-xs font-semibold text-foreground sm:text-sm">Yash Kumar Rahadve</p><p className="mt-0.5 text-[11px] text-muted-foreground">Building from Bhopal, India</p></div>
            </div>
          </motion.div>
        </div>
      </div>

      <a href="#projects" aria-label="Scroll to selected work" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary lg:flex"><span className="text-[10px] font-medium tracking-[0.16em] uppercase">Explore work</span><ArrowDown size={16} className="animate-bounce" /></a>
    </section>
  );
};
