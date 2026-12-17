import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { getCategoryLabel, sortImages } from "../utils/project";
import "./ProjectCard.css";

function ProjectCard({ project, wide = false }) {
  const images = sortImages(project).map((item) => item.image);
  if (images.length === 0 && project.image) images.push(project.image);

  const [activeImage, setActiveImage] = useState(0);
  const projectUrl = `/projects/${project.slug}`;
  const category = getCategoryLabel(project);

  const showImage = (step) => {
    setActiveImage((current) => (current + step + images.length) % images.length);
  };

  return (
    <article className={`portfolio-card ${wide ? "is-wide" : ""}`}>
      <div className="portfolio-media">
        <Link
          to={projectUrl}
          className="portfolio-image"
          aria-label={`View ${project.title}`}
        >
          {images.length > 0 ? (
            images.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={index === activeImage ? project.title : ""}
                loading="lazy"
                className={index === activeImage ? "active" : ""}
              />
            ))
          ) : (
            <div className="portfolio-placeholder">Images coming soon</div>
          )}

          <span className="portfolio-view" aria-hidden="true">
            View Project <ArrowUpRight size={15} />
          </span>
        </Link>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="image-arrow left"
              onClick={() => showImage(-1)}
              aria-label={`Previous image of ${project.title}`}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              className="image-arrow right"
              onClick={() => showImage(1)}
              aria-label={`Next image of ${project.title}`}
            >
              <ChevronRight size={18} />
            </button>

            <div className="image-dots" aria-hidden="true">
              {images.map((src, index) => (
                <span
                  key={index}
                  className={index === activeImage ? "active" : ""}
                ></span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="portfolio-info">
        <div>
          {category && <p className="portfolio-category">{category}</p>}
          <h3>
            <Link to={projectUrl}>{project.title}</Link>
          </h3>
        </div>

        <div className="portfolio-meta">
          {project.location && <span>{project.location}</span>}
          {project.completion_year && <span>{project.completion_year}</span>}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
