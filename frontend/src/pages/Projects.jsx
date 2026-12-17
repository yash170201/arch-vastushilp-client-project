import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutGrid, List, Search, X } from "lucide-react";

import { getProjects } from "../services/projectService";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import { getCategoryLabel, getCoverImage } from "../utils/project";
import "./Projects.css";

const ALL = "All";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [activeCategory, setActiveCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");

  // Floating image that follows the cursor in list view
  const [preview, setPreview] = useState({ image: null, visible: false });
  const previewRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProjects() {
      try {
        setLoading(true);
        setError("");
        const data = await getProjects();
        if (!cancelled) setProjects(data);
      } catch (err) {
        if (!cancelled) setError(err.message || "Unable to load projects.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  // Categories with how many projects each one has
  const categoryCounts = projects.reduce((counts, project) => {
    const label = getCategoryLabel(project);
    if (label) counts[label] = (counts[label] || 0) + 1;
    return counts;
  }, {});
  const categories = [ALL, ...Object.keys(categoryCounts).sort()];

  const search = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) => {
    const label = getCategoryLabel(project);
    if (activeCategory !== ALL && label !== activeCategory) return false;
    if (!search) return true;

    return [project.title, project.location, label, project.completion_year]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(search));
  });

  const clearFilters = () => {
    setActiveCategory(ALL);
    setQuery("");
  };

  const movePreview = (e) => {
    if (e.pointerType !== "mouse" || !previewRef.current) return;
    previewRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };

  return (
    <main className="projects-page">
      {/* HERO */}
      <section className="portfolio-hero">
        <div className="container">
          <p className="section-label rise-in" style={{ "--delay": "0.1s" }}>
            OUR PORTFOLIO
          </p>

          <h1>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.25s" }}>
                Spaces shaped
              </span>
            </span>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.4s" }}>
                by <em>vision.</em>
              </span>
            </span>
          </h1>

          <div className="portfolio-hero-bottom rise-in" style={{ "--delay": "0.7s" }}>
            <p>
              A collection of spaces, ideas and architectural expressions
              shaped with purpose.
            </p>

            {!loading && !error && projects.length > 0 && (
              <dl className="portfolio-stats">
                <div>
                  <dt>Projects</dt>
                  <dd>{String(projects.length).padStart(2, "0")}</dd>
                </div>
                <div>
                  <dt>Categories</dt>
                  <dd>
                    {String(categories.length - 1).padStart(2, "0")}
                  </dd>
                </div>
              </dl>
            )}
          </div>
        </div>
      </section>

      <section className="container portfolio-section">
        {loading && <p className="api-status">Loading projects...</p>}

        {!loading && error && (
          <div className="api-error">
            <p>{error}</p>
            <button onClick={() => setRetryCount((count) => count + 1)}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* TOOLBAR: sticks under the navbar while scrolling */}
            <div className="portfolio-toolbar">
              <div
                className="portfolio-filters"
                role="group"
                aria-label="Filter projects by category"
              >
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={activeCategory === category ? "selected" : ""}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                    <sup>
                      {category === ALL
                        ? projects.length
                        : categoryCounts[category]}
                    </sup>
                  </button>
                ))}
              </div>

              <div className="portfolio-tools">
                <label className="portfolio-search">
                  <Search size={16} aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search projects or places"
                    aria-label="Search projects"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </label>

                <div
                  className="portfolio-view-toggle"
                  role="group"
                  aria-label="Layout"
                >
                  <button
                    type="button"
                    className={view === "grid" ? "selected" : ""}
                    aria-pressed={view === "grid"}
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                  >
                    <LayoutGrid size={17} />
                  </button>
                  <button
                    type="button"
                    className={view === "list" ? "selected" : ""}
                    aria-pressed={view === "list"}
                    onClick={() => setView("list")}
                    aria-label="List view"
                  >
                    <List size={17} />
                  </button>
                </div>
              </div>
            </div>

            <p className="portfolio-count" aria-live="polite">
              Showing {filteredProjects.length} of {projects.length}{" "}
              {projects.length === 1 ? "project" : "projects"}
            </p>

            {filteredProjects.length === 0 ? (
              <div className="empty-projects">
                <h3>
                  {projects.length === 0
                    ? "No projects available yet."
                    : "No projects match your search."}
                </h3>
                {projects.length > 0 ? (
                  <button type="button" onClick={clearFilters}>
                    Clear filters
                  </button>
                ) : (
                  <Link to="/contact">Discuss a project</Link>
                )}
              </div>
            ) : view === "grid" ? (
              <div className="portfolio-grid" key={`grid-${activeCategory}`}>
                {filteredProjects.map((project, index) => {
                  // Rhythm: one wide card, then two side by side. A card left
                  // alone on the last row also goes wide instead of leaving a gap.
                  const isLast = index === filteredProjects.length - 1;
                  const wide =
                    index % 3 === 0 || (index % 3 === 1 && isLast);

                  return (
                    <Reveal
                      key={project.id}
                      className={`portfolio-grid-item ${wide ? "is-wide" : ""}`}
                      delay={(index % 3) * 120}
                    >
                      <ProjectCard project={project} wide={wide} />
                    </Reveal>
                  );
                })}
              </div>
            ) : (
              <div
                className="portfolio-list"
                key={`list-${activeCategory}`}
                onPointerMove={movePreview}
                onPointerLeave={() =>
                  setPreview((current) => ({ ...current, visible: false }))
                }
              >
                {filteredProjects.map((project, index) => {
                  const cover = getCoverImage(project);

                  return (
                    <Reveal key={project.id} delay={Math.min(index, 6) * 60}>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="portfolio-row"
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") {
                            setPreview({ image: cover, visible: Boolean(cover) });
                          }
                        }}
                      >
                        {cover && (
                          <img
                            className="portfolio-row-thumb"
                            src={cover}
                            alt=""
                            loading="lazy"
                          />
                        )}
                        <span className="portfolio-row-title">
                          {project.title}
                        </span>
                        <span className="portfolio-row-category">
                          {getCategoryLabel(project)}
                        </span>
                        <span className="portfolio-row-location">
                          {project.location}
                        </span>
                        <span className="portfolio-row-year">
                          {project.completion_year || "—"}
                        </span>
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </Link>
                    </Reveal>
                  );
                })}

                <div
                  ref={previewRef}
                  className={`portfolio-preview ${
                    preview.visible ? "visible" : ""
                  }`}
                  aria-hidden="true"
                >
                  {preview.image && <img src={preview.image} alt="" />}
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* CTA */}
      <section className="portfolio-cta">
        <Reveal className="container">
          <p className="section-label">YOUR PROJECT NEXT?</p>
          <h2>
            Let's design a space <em>you'll love.</em>
          </h2>
          <Link to="/contact" className="portfolio-cta-button">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Projects;
