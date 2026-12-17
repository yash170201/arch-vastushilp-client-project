import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Expand, MessageCircle } from "lucide-react";

import { getProjectBySlug, getProjects } from "../services/projectService";
import Reveal from "../components/Reveal";
import ParallaxImage from "../components/ParallaxImage";
import Lightbox from "../components/Lightbox";
import { getCategoryLabel, getCoverImage, sortImages } from "../utils/project";
import { whatsappLink } from "../data/studio";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { slug } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [allProjects, setAllProjects] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProject() {
      try {
        setLoading(true);
        setError("");
        setProject(null);
        setLightboxIndex(null);

        const data = await getProjectBySlug(slug);
        if (!cancelled) setProject(data);
      } catch (err) {
        if (!cancelled) setError(err.message || "Unable to load project.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProject();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // The full list is only used for the "Next project" link, so a failure
  // here is ignored rather than shown.
  useEffect(() => {
    let cancelled = false;

    getProjects()
      .then((data) => {
        if (!cancelled) setAllProjects(data);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <main className="project-details-page">
        <p className="container api-status">Loading project...</p>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main className="project-details-page">
        <div className="container api-error">
          <p>{error || "Project not found."}</p>
          <Link to="/projects">Back to Projects</Link>
        </div>
      </main>
    );
  }

  const images = sortImages(project);
  const category = getCategoryLabel(project) || "Architecture";
  const location = project.location || "Location not specified";

  const currentIndex = allProjects.findIndex((item) => item.slug === slug);
  const nextProject =
    allProjects.length > 1 && currentIndex !== -1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;
  const nextCover = getCoverImage(nextProject);

  const enquiryMessage = `Hello Vastushilp Design Space! I saw your project "${project.title}" and would like to discuss a similar project.`;

  return (
    <main className="project-details-page">
      {/* HERO */}
      <section className="project-detail-hero">
        <div className="container">
          <Link to="/projects" className="back-to-projects rise-in">
            <ArrowLeft size={18} />
            All Projects
          </Link>

          <p className="section-label rise-in" style={{ "--delay": "0.1s" }}>
            {category}
          </p>

          <h1>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.2s" }}>
                {project.title}
              </span>
            </span>
          </h1>

          <dl className="project-facts rise-in" style={{ "--delay": "0.5s" }}>
            <div>
              <dt>Location</dt>
              <dd>{location}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{category}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.completion_year || "—"}</dd>
            </div>
            <div>
              <dt>Photos</dt>
              <dd>{images.length}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* COVER IMAGE: opens the gallery */}
      {images.length > 0 && (
        <section className="container project-main-image">
          <button
            type="button"
            className="project-cover-button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`Open ${project.title} photo gallery`}
          >
            <ParallaxImage
              className="project-cover"
              src={images[0].image}
              alt={images[0].caption || project.title}
              strength={90}
            />
            <span className="project-cover-hint">
              <Expand size={16} />
              {images.length > 1
                ? `View all ${images.length} photos`
                : "View full size"}
            </span>
          </button>
        </section>
      )}

      {/* DESCRIPTION */}
      <section className="container project-description-section">
        <Reveal className="project-description">
          <p className="section-label">ABOUT THE PROJECT</p>
          <h2>
            Designed with <em>purpose.</em>
          </h2>
          <p>
            {project.description ||
              "More details about this project coming soon."}
          </p>
        </Reveal>

        <Reveal className="project-enquire" delay={150}>
          <p className="section-label">LIKE WHAT YOU SEE?</p>
          <h3>Let's create a space like this for you.</h3>

          <a
            href={whatsappLink(enquiryMessage)}
            target="_blank"
            rel="noreferrer"
            className="project-enquire-primary"
          >
            <MessageCircle size={17} />
            Discuss on WhatsApp
          </a>

          <Link to="/contact" className="project-enquire-secondary">
            Send an enquiry <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </section>

      {/* GALLERY */}
      {images.length > 1 && (
        <section className="container project-gallery-section">
          <Reveal>
            <p className="section-label">PROJECT GALLERY</p>
            <h2>
              Every detail. <em>Every space.</em>
            </h2>
          </Reveal>

          <div className="project-gallery">
            {images.slice(1).map((image, index) => (
              <Reveal
                key={image.id}
                variant="image"
                className="project-gallery-item"
                delay={(index % 2) * 150}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index + 1)}
                  aria-label={`Open photo ${index + 2} of ${images.length}`}
                >
                  <img
                    src={image.image}
                    alt={image.caption || project.title}
                    loading="lazy"
                  />
                  <span className="gallery-expand" aria-hidden="true">
                    <Expand size={18} />
                  </span>
                </button>
                {image.caption && <p>{image.caption}</p>}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* NEXT PROJECT */}
      {nextProject && (
        <Link
          to={`/projects/${nextProject.slug}`}
          className="next-project"
          aria-label={`Next project: ${nextProject.title}`}
        >
          {nextCover && (
            <img src={nextCover} alt="" loading="lazy" aria-hidden="true" />
          )}
          <span className="next-project-overlay"></span>
          <span className="container next-project-content">
            <span className="next-project-label">NEXT PROJECT</span>
            <span className="next-project-title">{nextProject.title}</span>
            <span className="next-project-meta">
              {getCategoryLabel(nextProject)}
              {nextProject.location ? ` · ${nextProject.location}` : ""}
              <ArrowUpRight size={20} />
            </span>
          </span>
        </Link>
      )}

      {lightboxIndex !== null && images.length > 0 && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          title={project.title}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      )}
    </main>
  );
}

export default ProjectDetails;
