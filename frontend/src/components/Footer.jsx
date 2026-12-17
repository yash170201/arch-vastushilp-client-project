import { Phone } from "lucide-react";

import { WhatsAppIcon } from "./SocialIcons";
import {
  CALL_DISPLAY,
  CALL_LINK,
  WHATSAPP_NUMBER,
  whatsappLink,
} from "../data/studio";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2>VASTUSHILP</h2>
          <span>DESIGN SPACE</span>
          <p>Architecture · Interior Design · Planning</p>
        </div>

        <div className="footer-details">
          <div>
            <span className="footer-label">PRINCIPAL ARCHITECT</span>
            <p>Ar. Chetan Agrawal</p>
          </div>

          <div>
            <span className="footer-label">STUDIO LOCATION</span>
            <p>Indore, Madhya Pradesh</p>
          </div>

          <div>
            <span className="footer-label">GET IN TOUCH</span>
            <a
              href={whatsappLink("Hello Vastushilp Design Space!")}
              target="_blank"
              rel="noreferrer"
              className="footer-contact"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={17} />
              {WHATSAPP_NUMBER.slice(2)}
            </a>
            <a href={CALL_LINK} className="footer-contact" aria-label="Call us">
              <Phone size={17} aria-hidden="true" />
              {CALL_DISPLAY.replace("+91 ", "")}
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Vastushilp Design Space.</p>
        <p>Architecture with purpose. Spaces with meaning.</p>
      </div>
    </footer>
  );
}

export default Footer;
