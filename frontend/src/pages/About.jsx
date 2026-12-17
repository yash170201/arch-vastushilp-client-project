import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../components/Reveal";
import ParallaxImage from "../components/ParallaxImage";
import ScrollHighlightText from "../components/ScrollHighlightText";
import images from "../data/images";
import "./About.css";

const principles = [
  {
    number: "01",
    title: "Purposeful Design",
    description:
      "We believe good design begins with listening, understanding and making every decision meaningful.",
  },
  {
    number: "02",
    title: "Timeless Expression",
    description:
      "We look beyond passing trends to create balanced spaces with lasting character and identity.",
  },
  {
    number: "03",
    title: "Human Connection",
    description:
      "We place people at the centre of our approach, creating spaces that feel natural and intuitive.",
  },
];

function About() {
  const scrollToStory = () => {
    document.getElementById("story")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="container about-hero-content">
          <p className="section-label rise-in" style={{ "--delay": "0.1s" }}>
            VASTUSHILP DESIGN SPACE — EST. 2024
          </p>

          <h1>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.25s" }}>
                Spaces shaped by
              </span>
            </span>
            <span className="line-mask">
              <span
                className="line-up about-line-accent"
                style={{ "--delay": "0.45s" }}
              >
                thought and purpose.
              </span>
            </span>
          </h1>

          <div className="about-hero-bottom">
            <span className="about-hero-rule" aria-hidden="true"></span>

            <p className="rise-in" style={{ "--delay": "0.9s" }}>
              Architecture is more than creating structures. It is about shaping
              experiences, emotions and the way people live.
            </p>

            <button
              type="button"
              className="about-scroll rise-in"
              style={{ "--delay": "1.05s" }}
              onClick={scrollToStory}
            >
              Our story <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="about-story section-padding" id="story">
        <div className="container">
          <Reveal className="about-story-heading">
            <p className="section-label">A LITTLE ABOUT US</p>
            <h2>
              We believe every space has a story waiting to{" "}
              <span>take shape.</span>
            </h2>
          </Reveal>

          <div className="about-story-grid">
            <Reveal variant="image">
              <ParallaxImage
                className="about-story-image"
                src={images.aboutStory}
                alt="Contemporary architectural interior"
              />
            </Reveal>

            <div className="about-story-content">
              <Reveal as="p">
                At Vastushilp Design Space, we see architecture as a thoughtful
                balance between creativity, functionality and context.
              </Reveal>

              <Reveal as="p" delay={120}>
                Every project begins with understanding the people who will
                experience the space, the environment around it and the purpose
                it needs to serve.
              </Reveal>

              <Reveal as="p" delay={240}>
                Through considered planning, material exploration and attention
                to detail, we strive to create environments that are meaningful
                and enduring.
              </Reveal>

              <Reveal delay={360}>
                <Link to="/contact" className="text-link">
                  Let's create something meaningful
                  <ArrowUpRight size={18} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT: words light up while scrolling */}
      <section className="about-statement">
        <div className="container">
          <ScrollHighlightText
            text="Good design begins with listening — to people, to the site and to the purpose every space needs to serve."
          />
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="philosophy-section section-padding">
        <div className="container">
          <Reveal className="philosophy-heading">
            <p className="section-label">WHAT GUIDES OUR WORK</p>
            <h2>
              Our design <span>philosophy.</span>
            </h2>
            <p>
              Three principles that shape the way we think, design and build.
            </p>
          </Reveal>

          <div className="philosophy-grid">
            {principles.map((principle, index) => (
              <Reveal
                key={principle.number}
                className="philosophy-card"
                delay={index * 140}
                tabIndex={0}
              >
                <span className="philosophy-number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
                <span className="philosophy-rule" aria-hidden="true"></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECT */}
      <section className="architect-section section-padding">
        <div className="container architect-grid">
          <Reveal variant="image" className="architect-image-wrapper">
            {/* Replace with a real photo of Ar. Chetan Agrawal */}
            <ParallaxImage
              className="architect-image"
              src={images.aboutArchitect}
              alt="Ar. Chetan Agrawal, Principal Architect"
              strength={60}
            />
          </Reveal>

          <div className="architect-content">
            <Reveal as="p" className="section-label">
              THE MIND BEHIND THE SPACE
            </Reveal>

            <Reveal as="h2" delay={100}>
              Ar. Chetan
              <br />
              <span>Agrawal.</span>
            </Reveal>

            <Reveal as="p" className="architect-role" delay={200}>
              Principal Architect
            </Reveal>

            <Reveal className="architect-line" delay={250}></Reveal>

            <Reveal as="p" className="architect-bio" delay={300}>
              Leading the design vision at Vastushilp Design Space, bringing
              together architectural thinking, creative exploration and a
              commitment to purposeful spaces.
            </Reveal>

            <Reveal delay={400}>
              <Link to="/contact" className="text-link">
                Connect with our studio
                <ArrowUpRight size={18} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="about-cta">
        <Reveal className="container">
          <p className="section-label">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's shape something
            <span> extraordinary.</span>
          </h2>

          <Link to="/contact" className="about-cta-button">
            Start a Conversation
            <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default About;
