"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { caseStudies, featuredRepositories } from "@/app/content/portfolio";

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    // Content remains readable before hydration or if motion is disabled.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });

    section.querySelectorAll("[data-scroll-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#0a0a0a] px-6 pb-28 pt-24 md:pt-36" aria-labelledby="case-studies-heading">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] text-[#c8ff00]">
          Projects
        </p>
        <div data-scroll-reveal="title" className="mt-5 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
          <h2 id="case-studies-heading" className="font-[family-name:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight text-[#ededed] md:text-7xl">
            Case studies
          </h2>
          <p className="max-w-[52ch] font-[family-name:var(--font-body)] text-base leading-relaxed text-[#999]">
            A closer look at the systems I&apos;ve worked on at CodeHaste, KingpiN and Zluri, along with my personal projects. Repositories are linked where the code is public.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {caseStudies.map((study, i) => (
            <article key={study.id} id={study.id} data-scroll-reveal="card" className={`relative min-w-0 border border-[#2a2a2a] bg-[#11100f] p-6 md:p-8 ${i === 0 ? "md:col-span-2" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[#999]">{study.context}</p>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#c8ff00]">0{i + 1}</span>
              </div>
              <p className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#c8ff00] md:text-4xl">{study.metric}</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-tight text-[#ededed] md:text-3xl">{study.title}</h3>
              <dl className={`mt-6 grid gap-5 ${i === 0 ? "md:grid-cols-3" : ""}`}>
                {([["Challenge", study.problem], ["Engineering", study.approach], ["Outcome", study.result]] as const).map(([label, detail]) => (
                  <div key={label}>
                    <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#c8ff00]">{label}</dt>
                    <dd className="mt-2 font-[family-name:var(--font-body)] text-sm leading-[1.7] text-[#aaa]">{detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                {study.stack.map((tag) => <span key={tag} className="border border-[#333] px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[#aaa]">{tag}</span>)}
              </div>
              {"link" in study && <a href={study.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.12em] text-[#c8ff00] hover:underline"><Github size={15} aria-hidden/> View code <ExternalLink size={13} aria-hidden/></a>}
            </article>
          ))}
        </div>

        <h2 data-scroll-reveal="title" className="mt-24 mb-8 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em] text-[#888]">Featured repositories</h2>
        <div className="border-t border-[#222]">
          {featuredRepositories.map((project) => (
            <article key={project.name} data-scroll-reveal="row" className="group grid grid-cols-1 gap-6 border-b border-[#222] py-8 transition-colors hover:border-[#444] sm:grid-cols-[1fr_auto] sm:items-start">
              <div className="min-w-0">
                <h3 className="mb-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#ededed] group-hover:text-[#c8ff00]">{project.name}</h3>
                <p className="mb-4 max-w-[65ch] font-[family-name:var(--font-body)] text-sm leading-relaxed text-[#999]">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => <span key={tag} className="border border-[#333] px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[#aaa]">{tag}</span>)}
                </div>
              </div>
              <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub`} className="inline-flex h-fit items-center gap-2 border border-[#444] px-4 py-2.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[#aaa] hover:border-[#c8ff00] hover:text-[#c8ff00]"><Github size={14} aria-hidden/> View repository</a>
            </article>
          ))}
        </div>
        <a href="https://github.com/LuC1f3-r" target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#aaa] hover:text-[#c8ff00]">View all on GitHub <ExternalLink size={14} aria-hidden/></a>
      </div>
    </section>
  );
}
