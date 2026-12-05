import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projectCatalog } from "@/data/projectCatalog";
import { ProjectDetailDialog } from "@/components/ProjectDetailDialog";
import { Tags } from "@/components/PortfolioUI";
const filters = [
  ["all", "All projects"],
  ["fullstack", "Full stack"],
  ["generativeai", "Generative AI"],
  ["experiments", "Experiments"],
];
export function ProjectsPage() {
  const [category, setCategory] = useState("all"),
    [params, setParams] = useSearchParams();
  const selected =
    projectCatalog.find((p) => String(p.id) === params.get("project")) || null;
  const projects =
    category === "all"
      ? projectCatalog
      : projectCatalog.filter((p) => p.categoryIds.includes(category));
  return (
    <div className="project-collection wrap">
      <Link className="back-link" to="/#projects">
        <ArrowLeft size={16} />
        Back to portfolio
      </Link>
      <h1>
        Selected work.
        <br />
        <span>A closer look at what I build.</span>
      </h1>
      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map(([id, label]) => (
          <button
            className="filter-button"
            key={id}
            onClick={() => setCategory(id)}
            aria-pressed={category === id}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="collection-count" role="status">
        {projects.length} projects
      </p>
      <div className="archive-grid">
        {projects.map((project) => (
          <article className="archive-card" key={project.id}>
            <button
              className="archive-preview"
              onClick={() => setParams({ project: String(project.id) })}
              aria-label={`View ${project.name} details`}
            >
              <img
                src={project.image}
                alt={`${project.name} preview`}
                width="1200"
                height="675"
                loading="lazy"
              />
            </button>
            <div className="archive-copy">
              <p className="eyebrow">
                {project.needsReview ? "Details coming soon" : project.category}
              </p>
              <h2>{project.name}</h2>
              <p>{project.summary}</p>
              {!project.needsReview && (
                <Tags items={project.tech.slice(0, 4)} />
              )}
              <button
                className="text-button"
                onClick={() => setParams({ project: String(project.id) })}
              >
                Learn more
                <ArrowUpRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
      <ProjectDetailDialog
        project={selected}
        onClose={() => setParams({}, { replace: true })}
      />
    </div>
  );
}
