import { languages, projects, skills, type Project } from "@/content/profile";
import Reveal from "./Reveal";

// "https://www.stepstone.de/" → "stepstone.de"
function domain(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/45">
          <span className="text-paper/30">{String(index + 1).padStart(2, "0")}</span> · {project.context}
        </p>
        {project.live && (
          <span
            aria-hidden="true"
            className="text-xl text-paper/40 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-vermilion"
          >
            ↗
          </span>
        )}
      </div>
      <h3 className={`mt-5 font-display text-paper ${featured ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{project.name}</h3>
      <p className={`mt-3 text-paper/85 ${featured ? "text-lg" : "text-base"}`}>{project.tagline}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-paper/60">{project.description}</p>
      {project.scale && (
        <p className="mt-6 border-l-2 border-vermilion pl-3 font-mono text-[11px] uppercase tracking-[0.2em] text-vermilion">
          {project.scale}
        </p>
      )}
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
        {project.stack.map((item) => (
          <li key={item} className="border border-paper/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-paper/60">
            {item}
          </li>
        ))}
      </ul>
      {project.live && (
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-paper group-hover:text-vermilion">
          {domain(project.live)}
        </p>
      )}
      {project.code && (
        <a
          href={project.code}
          target="_blank"
          rel="noreferrer"
          className="mt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/70 hover:text-vermilion"
        >
          Code ↗
        </a>
      )}
    </>
  );

  const frame =
    "group relative flex h-full flex-col overflow-hidden border border-paper/10 bg-ink/60 p-7 transition-colors duration-300 hover:border-vermilion/60 sm:p-9";

  // Cards with a live site are one big link; the rest stay plain articles
  return project.live ? (
    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name} — ${project.tagline} (opens ${domain(project.live)})`}
      className={frame}
    >
      {body}
    </a>
  ) : (
    <article className={frame}>{body}</article>
  );
}

export default function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-ash/40 px-6 py-32 sm:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">Work</p>
          <h2 id="work-title" className="mt-2 font-display text-4xl text-paper sm:text-6xl">
            Built, shipped, still running.
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-paper/60">
            Products people use every day — from a job search in Germany to a stadium on-sale in the US. Click through: they&apos;re live.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => {
            // Large screens: 2 featured per row, then 3 per row; a short last row stretches to fill it
            const featured = index < 2;
            const leftover = (projects.length - 2) % 3;
            const inLastRow = !featured && index >= projects.length - leftover;
            const lgSpan = featured || (inLastRow && leftover === 2) ? "lg:col-span-3" : inLastRow ? "lg:col-span-6" : "lg:col-span-2";
            // Medium screens: 2 per row; an odd last card spans both columns
            const mdSpan = index === projects.length - 1 && projects.length % 2 === 1 ? "md:col-span-2" : "";
            return (
              <Reveal key={project.name} delay={(index % 3) * 80} className={`h-full ${lgSpan} ${mdSpan}`}>
                <ProjectCard project={project} index={index} featured={featured} />
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-[2fr_1fr]">
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">Arsenal</h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <li key={skill} className="bg-paper/5 px-3 py-2 text-sm text-paper/80">
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-paper/50">Languages</h3>
            <dl className="mt-6 grid gap-3">
              {languages.map((language) => (
                <div key={language.name} className="flex justify-between border-b border-paper/10 pb-2 text-sm">
                  <dt className="text-paper/80">{language.name}</dt>
                  <dd className="font-mono text-paper/50">{language.level}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
