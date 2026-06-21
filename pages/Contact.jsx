import { useEffect, useState } from "react";

import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import "../styles/pages/contact.scss";

const contactCards = [
  {
    title: "Email",
    value: "support@fittrack.app",
    description: "Best for product help, billing, and account questions.",
    icon: "✉️",
  },
  {
    title: "Response Time",
    value: "Under 24 hours",
    description: "We usually reply fast on business days.",
    icon: "⏱️",
  },
  {
    title: "Community",
    value: "7 days a week",
    description: "Training questions, feedback, and feature ideas are welcome.",
    icon: "💬",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) {
      return undefined;
    }

    const timer = setTimeout(() => setSubmitted(false), 3000);

    return () => clearTimeout(timer);
  }, [submitted]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="page page--wide contact">
      <section className="contact__hero">
        <div className="contact__hero-copy">
          <span className="contact__eyebrow">Contact Us</span>
          <h1>Talk to the FitTrack team.</h1>
          <p>
            Questions, feedback, or partnership ideas? Send a message and we’ll
            get back to you with a clear next step.
          </p>
        </div>

        <div className="contact__support">
          {contactCards.map((card) => (
            <Card key={card.title} className="contact__support-card" hover>
              <span className="contact__support-icon">{card.icon}</span>
              <h3>{card.title}</h3>
              <strong>{card.value}</strong>
              <p>{card.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="contact__content">
        <Card className="contact__form-card" hover>
          <div className="contact__form-header">
            <h2>Send a message</h2>
            <p>We’ll use this to respond, never to spam you.</p>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__form-grid">
              <Input
                label="Full Name"
                name="name"
                type="text"
                placeholder="Alex Johnson"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Input
                label="Email"
                name="email"
                type="email"
                placeholder="alex@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <Input
              label="Subject"
              name="subject"
              type="text"
              placeholder="How can we help?"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <div className="contact__message-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Tell us what you need help with..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__form-actions">
              <Button type="submit" size="lg">
                Send Message
              </Button>
              {submitted && (
                <span className="contact__success">
                  Message queued. We’ll reply soon.
                </span>
              )}
            </div>
          </form>
        </Card>

        <Card className="contact__aside" hover>
          <span className="contact__aside-badge">Fast support</span>
          <h2>What happens next?</h2>
          <ul>
            <li>We read your request and sort it by topic.</li>
            <li>You get a reply with steps or follow-up questions.</li>
            <li>If it’s product feedback, it goes into our roadmap queue.</li>
          </ul>
        </Card>
      </section>
    </div>
  );
}

export default Contact;
