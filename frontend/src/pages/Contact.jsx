import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

import Reveal from "../components/Reveal";
import { socialIcons } from "../components/socialIconMap";
import { serviceTitles } from "../data/services";
import {
  PHONE_DISPLAY,
  PHONE_LINK,
  locations,
  socialLinks,
  mapEmbedUrl,
  mapLink,
  whatsappLink,
} from "../data/studio";
import { createEnquiry } from "../services/enquiryService";
import { cleanInput } from "../utils/security";
import "./Contact.css";

const serviceOptions = [...serviceTitles, "Other"];

const budgetOptions = [
  "Under ₹10 lakh",
  "₹10 – 25 lakh",
  "₹25 – 50 lakh",
  "₹50 lakh +",
  "Not sure yet",
];

const MESSAGE_LIMIT = 1000;

// Mirrors the limits enforced by the backend.
const FIELD_LIMITS = {
  name: 150,
  phone: 16,
  email: 254,
  location: 150,
  message: MESSAGE_LIMIT,
  website: 200,
};
const PHONE_PATTERN = /^[0-9+\s-]{10,16}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = "Please tell us your name.";

  if (!PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number (10 to 16 digits).";
  }

  if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "That email address doesn't look right.";
  }

  if (form.message.trim().length < 10) {
    errors.message = "Please share a few details about your project.";
  }

  return errors;
}

// Turn Django's { field: ["message"] } errors into { field: "message" }.
function fieldErrorsFromApi(data) {
  if (!data || typeof data !== "object") return {};

  return Object.fromEntries(
    Object.entries(data)
      .filter(([, value]) => Array.isArray(value))
      .map(([key, value]) => [key, value[0]]),
  );
}

function Contact() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("service");

  const [service, setService] = useState(
    serviceOptions.includes(requestedService)
      ? requestedService
      : serviceOptions[0],
  );
  const [budget, setBudget] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    message: "",
    website: "", // hidden spam trap: real visitors never fill this in
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [failureMessage, setFailureMessage] = useState("");
  const [activeLocation, setActiveLocation] = useState(0);

  const place = locations[activeLocation];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({
      ...current,
      [name]: cleanInput(value, FIELD_LIMITS[name] ?? 200),
    }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const fieldError = validate(form)[name];
    setErrors((current) => ({ ...current, [name]: fieldError || "" }));
  };

  // The full enquiry as plain text, used for the saved enquiry and WhatsApp.
  const buildSummary = () =>
    [
      `Service: ${service}`,
      `Project location: ${form.location.trim() || "Not specified"}`,
      `Budget: ${budget || "Not specified"}`,
      "",
      form.message.trim(),
    ].join("\n");

  const buildWhatsAppUrl = () =>
    whatsappLink(
      [
        "Hello Vastushilp Design Space!",
        "I would like to enquire about your services.",
        "",
        `Name: ${form.name.trim()}`,
        `Phone: ${form.phone.trim()}`,
        "",
        buildSummary(),
      ].join("\n"),
    );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validate(form);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      document
        .querySelector(`[name="${Object.keys(found)[0]}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    setFailureMessage("");

    try {
      await createEnquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        service,
        message: buildSummary(),
        website: form.website,
      });

      setStatus("sent");
    } catch (err) {
      const apiErrors = fieldErrorsFromApi(err.data);

      if (Object.keys(apiErrors).length > 0) {
        setErrors(apiErrors);
        setStatus("idle");
        return;
      }

      setFailureMessage(
        err.status === 429
          ? "You've sent several enquiries recently. Please try again later or reach us on WhatsApp."
          : "We couldn't send your enquiry right now.",
      );
      setStatus("failed");
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      email: "",
      location: "",
      message: "",
      website: "",
    });
    setBudget("");
    setErrors({});
    setStatus("idle");
  };

  const fieldClass = (name) => (errors[name] ? "form-field has-error" : "form-field");

  return (
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="container">
          <p className="section-label rise-in" style={{ "--delay": "0.1s" }}>
            LET'S CONNECT
          </p>

          <h1>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.25s" }}>
                Let's create spaces
              </span>
            </span>
            <span className="line-mask">
              <span className="line-up" style={{ "--delay": "0.4s" }}>
                that <em>inspire.</em>
              </span>
            </span>
          </h1>

          <p className="contact-hero-text rise-in" style={{ "--delay": "0.7s" }}>
            Every great space begins with a conversation. Tell us about your
            vision and let's bring it to life.
          </p>

          <div
            className="contact-quick rise-in"
            style={{ "--delay": "0.9s" }}
          >
            <a href={PHONE_LINK} className="contact-quick-card">
              <Phone size={20} />
              <span>
                <small>CALL US</small>
                {PHONE_DISPLAY}
              </span>
              <ArrowUpRight size={18} />
            </a>

            <a
              href={whatsappLink("Hello Vastushilp Design Space! I would like to discuss a project.")}
              target="_blank"
              rel="noreferrer"
              className="contact-quick-card"
            >
              <MessageCircle size={20} />
              <span>
                <small>WHATSAPP</small>
                Chat with our studio
              </span>
              <ArrowUpRight size={18} />
            </a>

            <a href="#project-enquiry" className="contact-quick-card">
              <Send size={20} />
              <span>
                <small>ENQUIRY FORM</small>
                Start your project
              </span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FORM + LOCATIONS */}
      <section className="contact-main section-padding">
        <div className="container contact-grid">
          {/* LEFT: locations and map */}
          <Reveal className="contact-information">
            <p className="section-label">VISIT THE STUDIO</p>

            <h2 className="section-title">
              Find us in <span className="accent-text">{place.name}.</span>
            </h2>

            <p className="contact-intro">
              Whether you're planning your dream home, renovating an existing
              space or creating a commercial environment, we're here to help
              you make it happen.
            </p>

            <div
              className="location-tabs"
              role="tablist"
              aria-label="Studio locations"
            >
              {locations.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={index === activeLocation}
                  className={index === activeLocation ? "active" : ""}
                  onClick={() => setActiveLocation(index)}
                >
                  <MapPin size={15} />
                  {item.name}
                </button>
              ))}
            </div>

            <div className="location-map" role="tabpanel">
              <iframe
                key={place.name}
                title={`Map of ${place.name}`}
                src={mapEmbedUrl(place)}
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-popups"
              ></iframe>
            </div>

            <a
              href={mapLink(place)}
              target="_blank"
              rel="noreferrer"
              className="location-link"
            >
              <span>
                <strong>{place.name}</strong>
                {place.region}
              </span>
              Open in Google Maps <ArrowUpRight size={16} />
            </a>

            {socialLinks.length > 0 && (
              <div className="social-section">
                <span className="social-heading">FOLLOW OUR WORK</span>

                <div className="social-links">
                  {socialLinks.map((link) => {
                    const Icon = socialIcons[link.label];

                    return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${link.label}: ${link.handle}`}
                      className="social-link"
                    >
                      {Icon && <Icon className="social-icon" />}
                      <span className="social-text">
                        <strong>{link.label}</strong>
                        <small>{link.handle}</small>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    );
                  })}
                </div>
              </div>
            )}
          </Reveal>

          {/* RIGHT: enquiry form */}
          <Reveal
            className="contact-form-wrapper"
            id="project-enquiry"
            delay={120}
          >
            {status === "sent" ? (
              <div className="enquiry-success" role="status">
                <span className="enquiry-success-icon">
                  <CheckCircle2 size={34} />
                </span>

                <h2>Thank you, {form.name.trim().split(" ")[0]}.</h2>
                <p>
                  We've received your enquiry and will call you on{" "}
                  <strong>{form.phone.trim()}</strong> soon.
                </p>

                <p className="enquiry-success-hint">
                  Want a faster reply? Send the same details to us on WhatsApp.
                </p>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-submit whatsapp"
                >
                  Send on WhatsApp <MessageCircle size={18} />
                </a>

                <div className="enquiry-success-links">
                  <button type="button" onClick={resetForm}>
                    Send another enquiry
                  </button>
                  <Link to="/projects">Browse our projects</Link>
                </div>
              </div>
            ) : (
              <>
                <div className="form-header">
                  <p className="section-label">PROJECT ENQUIRY</p>
                  <h2>Tell us about your vision.</h2>
                  <p>
                    Share a few details and our team will get back to you.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <fieldset className="form-field">
                    <legend>What do you need? *</legend>
                    <div className="chip-group">
                      {serviceOptions.map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={option === service ? "chip selected" : "chip"}
                          aria-pressed={option === service}
                          onClick={() => setService(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="form-row">
                    <div className={fieldClass("name")}>
                      <label htmlFor="name">Your Name *</label>
                      <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Enter your name"
                        maxLength={FIELD_LIMITS.name}
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <span className="field-error">{errors.name}</span>
                      )}
                    </div>

                    <div className={fieldClass("phone")}>
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 00000 00000"
                        maxLength={FIELD_LIMITS.phone}
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <span className="field-error">{errors.phone}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className={fieldClass("email")}>
                      <label htmlFor="email">Email (optional)</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@example.com"
                        maxLength={FIELD_LIMITS.email}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <span className="field-error">{errors.email}</span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="location">Project Location</label>
                      <input
                        id="location"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        maxLength={FIELD_LIMITS.location}
                        placeholder="City / project location"
                      />
                    </div>
                  </div>

                  <fieldset className="form-field">
                    <legend>Approximate budget (optional)</legend>
                    <div className="chip-group">
                      {budgetOptions.map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={option === budget ? "chip selected" : "chip"}
                          aria-pressed={option === budget}
                          onClick={() =>
                            setBudget(option === budget ? "" : option)
                          }
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className={fieldClass("message")}>
                    <label htmlFor="message">Tell us about your project *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Describe your requirements, plot or space size, ideas..."
                      rows="5"
                      maxLength={MESSAGE_LIMIT}
                      aria-invalid={Boolean(errors.message)}
                    />
                    <span className="field-meta">
                      {errors.message ? (
                        <span className="field-error">{errors.message}</span>
                      ) : (
                        <span></span>
                      )}
                      <span>
                        {form.message.length} / {MESSAGE_LIMIT}
                      </span>
                    </span>
                  </div>

                  {/* Spam trap: hidden from people, tempting to bots */}
                  <div className="hp-field" aria-hidden="true">
                    <label htmlFor="website">Leave this field empty</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        Sending <Loader2 size={17} className="spin" />
                      </>
                    ) : (
                      <>
                        Send Enquiry <Send size={17} />
                      </>
                    )}
                  </button>

                  {status === "failed" && (
                    <div className="form-failure" role="alert">
                      <p>{failureMessage}</p>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Send via WhatsApp instead <ArrowUpRight size={15} />
                      </a>
                    </div>
                  )}

                  <p className="form-note">
                    <CheckCircle2 size={15} />
                    Your details are only used to respond to your enquiry.
                  </p>
                </form>
              </>
            )}
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default Contact;
