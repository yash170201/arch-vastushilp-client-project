import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Check, Plus } from "lucide-react";

import Reveal from "../components/Reveal";
import services from "../data/services";
import "./Services.css";

const processSteps = [
  {
    title: "Discover",
    text: "We listen to how you live or work, study the site and agree on goals and budget.",
  },
  {
    title: "Concept",
    text: "Sketches and layouts explore the best response to the site, light and movement.",
  },
  {
    title: "Design",
    text: "Detailed drawings, materials and 3D views let you refine the design before work begins.",
  },
  {
    title: "Build",
    text: "We coordinate on site so the finished space stays true to the design.",
  },
];

// Placeholder answers: edit to match how the studio actually works.
const faqs = [
  {
    question: "Which areas do you work in?",
    answer:
      "We are based in Indore and Gwalior, Madhya Pradesh, and take on projects across the region. Get in touch about projects elsewhere.",
  },
  {
    question: "How does a project begin?",
    answer:
      "It starts with a conversation. Share your plot, requirements and budget through the enquiry form or WhatsApp and we will arrange a discussion and, where needed, a site visit.",
  },
  {
    question: "Can you handle both design and construction?",
    answer:
      "Yes. Our turnkey service covers design, construction, finishes and handover. You can also hire us for design only and use your own contractor.",
  },
  {
    question: "Do you take on interior-only or renovation projects?",
    answer:
      "Yes. Many of our projects are interiors and renovations, from a single room to a complete remodel.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on size and scope. After the first discussion we give you a realistic timeline for each stage, so you know what to expect.",
  },
];

function Services() {
  const [openService, setOpenService] = useState(services[0].id);
  const [openFaq, setOpenFaq] = useState(null);

  const scrollToServices = () => {
    document.getElementById("our-services")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="services-page">
      {/* HERO */}
      <section className="services-hero">
        <div className="container">
          <p className="section-label rise-in" style={{ "--delay": "0.1s" }}>
            OUR EXPERTISE
          </p>

          <h1>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.25s" }}>
                Spaces designed
              </span>
            </span>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.4s" }}>
                around <em>you.</em>
              </span>
            </span>
          </h1>

          <div
            className="services-hero-bottom rise-in"
            style={{ "--delay": "0.7s" }}
          >
            <p>
              Exploring possibilities through architecture, interior design and
              thoughtful planning.
            </p>

            <button
              type="button"
              className="services-scroll"
              onClick={scrollToServices}
            >
              Explore services <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* SERVICE EXPLORER */}
      <section
        className="services-explorer section-padding"
        id="our-services"
      >
        <div className="container">
          <Reveal className="services-page-heading">
            <p className="section-label">WHAT WE OFFER</p>
            <h2 className="section-title">
              Our <span className="accent-text">Services.</span>
            </h2>
          </Reveal>

          <div className="service-accordion">
            {services.map((service, index) => {
              const isOpen = openService === service.id;

              return (
                <Reveal
                  key={service.id}
                  className={`service-row ${isOpen ? "open" : ""}`}
                  delay={Math.min(index, 3) * 80}
                >
                  <h3>
                    <button
                      type="button"
                      className="service-row-header"
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${service.id}`}
                      id={`service-header-${service.id}`}
                      onClick={() => setOpenService(isOpen ? null : service.id)}
                    >
                      <span className="service-row-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="service-row-title">{service.title}</span>
                      <span className="service-row-toggle" aria-hidden="true">
                        <Plus size={22} />
                      </span>
                    </button>
                  </h3>

                  <div
                    className="service-row-panel"
                    id={`service-panel-${service.id}`}
                    role="region"
                    aria-labelledby={`service-header-${service.id}`}
                  >
                    <div className="service-row-panel-inner">
                      <div className="service-row-image">
                        <img
                          src={service.image}
                          alt=""
                          loading="lazy"
                        />
                      </div>

                      <div className="service-row-body">
                        <p>{service.description}</p>

                        <p className="service-row-includes-label">
                          WHAT'S INCLUDED
                        </p>
                        <ul>
                          {service.includes.map((item) => (
                            <li key={item}>
                              <Check size={16} aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>

                        <Link
                          to={`/contact?service=${encodeURIComponent(
                            service.title,
                          )}`}
                          className="service-row-cta"
                          tabIndex={isOpen ? 0 : -1}
                        >
                          Discuss {service.title}
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="services-process section-padding">
        <div className="container">
          <Reveal className="services-page-heading">
            <p className="section-label">HOW WE WORK</p>
            <h2 className="section-title">
              A clear path, <span className="accent-text">start to finish.</span>
            </h2>
          </Reveal>

          <div className="services-process-grid">
            {processSteps.map((step, index) => (
              <Reveal
                key={step.title}
                className="services-process-step"
                delay={index * 120}
              >
                <span className="services-process-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="services-faq section-padding">
        <div className="container services-faq-grid">
          <Reveal className="services-faq-heading">
            <p className="section-label">GOOD TO KNOW</p>
            <h2 className="section-title">
              Common <span className="accent-text">questions.</span>
            </h2>
          </Reveal>

          <Reveal className="faq-list" delay={120}>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div className={`faq-item ${isOpen ? "open" : ""}`} key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-header-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      {faq.question}
                      <Plus size={20} aria-hidden="true" />
                    </button>
                  </h3>

                  <div
                    className="faq-panel"
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-header-${index}`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <Reveal className="container">
          <p className="section-label">READY TO BEGIN?</p>
          <h2>
            Tell us about your <em>space.</em>
          </h2>
          <Link to="/contact" className="services-cta-button">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Services;
