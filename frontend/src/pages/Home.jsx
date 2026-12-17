import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../components/Reveal";
import images from "../data/images";
import services from "../data/services";
import { getFeaturedProjects } from "../services/projectService";
import { getCoverImage } from "../utils/project";
import "./Home.css";

const disciplines = [
  "Architecture",
  "Interior Design",
  "Landscaping",
  "Turnkey Solutions",
  "Space Planning",
  "3D Visualization",
];

const processSteps = [
  {
    title: "Discover",
    heading: "We listen first.",
    description:
      "Every project begins by understanding how you live or work, your site, your budget and what you hope the space will feel like.",
  },
  {
    title: "Concept",
    heading: "Ideas take shape.",
    description:
      "Sketches, zoning and layouts explore the best response to the site, natural light, movement and the way the spaces connect.",
  },
  {
    title: "Design",
    heading: "See it before it is built.",
    description:
      "Detailed drawings, material palettes and 3D views let you experience and refine the design before work begins on site.",
  },
  {
    title: "Build",
    heading: "Crafted into reality.",
    description:
      "We coordinate with contractors and craftspeople on site so the finished space stays true to the design, down to the last detail.",
  },
];

const PROCESS_INTERVAL = 5000;

function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeService, setActiveService] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [processPaused, setProcessPaused] = useState(false);

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const heroRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchProjects() {
      try {
        const data = await getFeaturedProjects();
        if (isMounted) setProjects(data);
      } catch (err) {
        if (isMounted) setError(err.message || "Unable to load projects.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  // Step through the design process on its own until the visitor picks a step.
  useEffect(() => {
    if (processPaused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveStep((step) => (step + 1) % processSteps.length);
    }, PROCESS_INTERVAL);

    return () => clearInterval(timer);
  }, [processPaused]);

  // Keep the carousel arrows and progress bar in step with the scroll position.
  const updateCarousel = () => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(track.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? track.scrollLeft / maxScroll : 1);
  };

  // Re-measure once the cards render and whenever the carousel is resized.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const observer = new ResizeObserver(() => updateCarousel());
    observer.observe(track);
    return () => observer.disconnect();
  }, [loading, projects.length]);

  // Move by one card in either direction.
  const scrollProjects = (direction) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  // Gentle parallax: the hero photo drifts against the mouse pointer.
  const handleHeroPointerMove = (e) => {
    if (e.pointerType !== "mouse" || !heroRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    heroRef.current.style.setProperty("--hero-x", `${x * -24}px`);
    heroRef.current.style.setProperty("--hero-y", `${y * -24}px`);
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const selectStep = (index) => {
    setProcessPaused(true);
    setActiveStep(index);
  };

  return (
    <main className="home-page">
      {/* HERO */}
      <section
        className="hero"
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
      >
        <div className="hero-media" aria-hidden="true">
          <div
            className="hero-image"
            style={{ backgroundImage: `url("${images.homeHero}")` }}
          ></div>
        </div>
        <div className="hero-overlay" aria-hidden="true"></div>

        <div className="hero-content container">
          <p className="hero-label hero-animate">
            ARCHITECTURE · INTERIOR DESIGN
          </p>

          <h1>
            <span className="hero-line hero-animate">Designing Spaces.</span>
            <span className="hero-line hero-line-accent hero-animate">
              Creating Experiences.
            </span>
          </h1>

          <p className="hero-description hero-animate">
            We transform ideas into meaningful spaces through thoughtful
            architecture and timeless interior design.
          </p>

          <div className="hero-actions hero-animate">
            <Link to="/projects" className="hero-button">
              Explore Our Work <ArrowUpRight size={16} />
            </Link>
            <Link to="/contact" className="hero-button hero-button-ghost">
              Start a Project
            </Link>
          </div>
        </div>

        <button
          type="button"
          className="hero-scroll"
          onClick={scrollToAbout}
          aria-label="Scroll to the next section"
        >
          <span>SCROLL</span>
          <span className="hero-scroll-line" aria-hidden="true"></span>
          <ArrowDown size={14} aria-hidden="true" />
        </button>
      </section>

      {/* DISCIPLINES MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...disciplines, ...disciplines].map((item, index) => (
            <span key={index}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="about-section section-padding" id="about">
        <div className="container about-grid">
          <Reveal variant="image" className="about-image-wrapper">
            <img
              src={images.homeAbout}
              alt="Contemporary architectural interior"
              loading="lazy"
            />
            <div className="about-image-caption">
              Thoughtfully designed spaces
            </div>
          </Reveal>

          <div className="about-content">
            <Reveal as="p" className="section-label">
              ABOUT OUR STUDIO
            </Reveal>

            <Reveal as="h2" className="section-title" delay={100}>
              Architecture is not just about buildings.
              <span className="accent-text"> It's about how we live.</span>
            </Reveal>

            <Reveal delay={200}>
              <p>
                Vastushilp Design Space is an architecture and interior design
                studio focused on creating thoughtful, functional and
                aesthetically refined spaces.
              </p>
              <p>
                We believe every space has a story. Our approach combines
                creativity, functionality and attention to detail to bring
                each client's vision to life.
              </p>
            </Reveal>

            <Reveal className="architect-signature" delay={300}>
              <span className="signature-line"></span>
              <div>
                <h3>Ar. Chetan Agrawal</h3>
                <span>Principal Architect</span>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <Link to="/about" className="text-link">
                More about the studio <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="projects-section section-padding" id="projects">
        <div className="container">
          <div className="projects-heading">
            <Reveal>
              <p className="section-label">SELECTED WORK</p>
              <h2 className="section-title">
                Spaces That <span className="accent-text">Inspire.</span>
              </h2>
            </Reveal>

            <Reveal as="p" delay={150}>
              A collection of architectural and interior design concepts
              shaped around people and places.
            </Reveal>
          </div>

          {loading ? (
            <p className="projects-status">Loading featured projects...</p>
          ) : error ? (
            <p className="projects-status">{error}</p>
          ) : projects.length === 0 ? (
            <p className="projects-status">
              No featured projects available yet.
            </p>
          ) : (
            <div
              className="projects-track"
              ref={trackRef}
              onScroll={updateCarousel}
              role="region"
              aria-label="Featured projects"
            >
              {projects.map((project, index) => {
                const coverImage = getCoverImage(project);

                return (
                  <Reveal
                    key={project.id}
                    className="project-slide"
                    delay={Math.min(index, 3) * 120}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      className="project-card"
                    >
                      {coverImage ? (
                        <img
                          src={coverImage}
                          alt={project.title}
                          loading="lazy"
                        />
                      ) : (
                        <div className="project-image-placeholder">
                          Image coming soon
                        </div>
                      )}

                      <div className="project-hover">
                        <h3>{project.title}</h3>
                        <span className="project-hover-cta">
                          View Project <ArrowUpRight size={16} />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}

          <Reveal className="projects-controls">
            <div className="projects-progress" aria-hidden="true">
              <span
                style={{ transform: `scaleX(${Math.max(scrollProgress, 0.04)})` }}
              ></span>
            </div>

            <Link to="/projects" className="text-link">
              View All Projects <ArrowUpRight size={16} />
            </Link>

            {(canScrollPrev || canScrollNext) && (
              <div className="projects-arrows">
                <button
                  type="button"
                  onClick={() => scrollProjects(-1)}
                  disabled={!canScrollPrev}
                  aria-label="Previous projects"
                >
                  <ArrowLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollProjects(1)}
                  disabled={!canScrollNext}
                  aria-label="Next projects"
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding" id="services">
        <div className="container">
          <Reveal className="services-heading">
            <p className="section-label">WHAT WE DO</p>
            <h2 className="section-title">
              Our Areas of <span className="accent-text">Expertise.</span>
            </h2>
          </Reveal>

          <div className="services-interactive">
            <Reveal className="services-list">
              {services.map((service, index) => {
                const isActive = index === activeService;

                return (
                  <button
                    type="button"
                    key={service.title}
                    className={`service-item ${isActive ? "active" : ""}`}
                    onMouseEnter={() => setActiveService(index)}
                    onFocus={() => setActiveService(index)}
                    onClick={() => setActiveService(index)}
                    aria-pressed={isActive}
                  >
                    <span className="service-item-title">{service.title}</span>
                    <ArrowUpRight size={22} aria-hidden="true" />
                  </button>
                );
              })}
            </Reveal>

            <Reveal className="service-preview" delay={150}>
              <div className="service-preview-images">
                {services.map((service, index) => (
                  <img
                    key={service.title}
                    src={service.image}
                    alt=""
                    loading="lazy"
                    className={index === activeService ? "active" : ""}
                  />
                ))}
              </div>

              <div className="service-preview-text" aria-live="polite">
                <h3 key={activeService}>{services[activeService].title}</h3>
                <p>{services[activeService].short}</p>
                <Link to="/services" className="text-link">
                  Explore Services <ArrowUpRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section section-padding">
        <div className="container">
          <Reveal className="process-heading">
            <p className="section-label">HOW WE WORK</p>
            <h2 className="section-title">
              From first idea to <span className="accent-text">finished space.</span>
            </h2>
          </Reveal>

          <Reveal className="process-steps" delay={100}>
            <div className="process-track" aria-hidden="true">
              <span
                className="process-track-fill"
                style={{
                  width: `${((activeStep + 1) / processSteps.length) * 100}%`,
                }}
              ></span>
            </div>

            <div className="process-tabs">
              {processSteps.map((step, index) => (
                <button
                  type="button"
                  key={step.title}
                  className={`process-tab ${
                    index === activeStep ? "active" : ""
                  } ${index < activeStep ? "done" : ""}`}
                  onClick={() => selectStep(index)}
                  aria-pressed={index === activeStep}
                >
                  <span className="process-dot" aria-hidden="true"></span>
                  {step.title}
                </button>
              ))}
            </div>

            <div className="process-panel" aria-live="polite" key={activeStep}>
              <h3>{processSteps[activeStep].heading}</h3>
              <p>{processSteps[activeStep].description}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section section-padding" id="contact">
        <Reveal className="container contact-content">
          <p className="section-label">LET'S CREATE SOMETHING MEANINGFUL</p>

          <h2>
            Have a vision?
            <br />
            <span>Let's build it together.</span>
          </h2>

          <p>
            Tell us about your next project. We'd love to explore the
            possibilities with you.
          </p>

          <Link to="/contact" className="contact-button">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Home;
