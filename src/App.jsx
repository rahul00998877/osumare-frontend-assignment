
import { useState } from "react";
import "./App.css";

import heroImage from "./assets/hero-illustration.png.png";
import expertiseImage from "./assets/digital-expertise.png.png";
import marketingImage from "./assets/marketing-insights.png.png";
import propertyImage from "./assets/property-inquiry.png.png";
import expertiseCtaImage from "./assets/expertise-cta.png";
import testimonialImage from "./assets/testimonial-video.png.png";
import logo from "./assets/osumare-logo.svg.png";

const services = [
  {
    icon: "⌁",
    title: "Automotive SEO",
    description:
      "Drive Your Success with Automotive SEO Strategies. Visibility and Customer Engagement.",
  },
  {
    icon: "◉",
    title: "PPC Precision",
    description:
      "Maximize visibility and drive quality traffic with meticulously managed Pay-Per-Click campaigns.",
  },
  {
    icon: "♧",
    title: "Social Acceleration",
    description:
      "Engage and influence your audience through social media platforms, amplifying your brand's presence.",
  },
  {
    icon: "▣",
    title: "Content Excellence",
    description:
      "Craft compelling, customized content that resonates with audiences and drives engagement.",
  },
  {
    icon: "▤",
    title: "Web Design",
    description:
      "Transform visitors into customers with high-performance websites designed for seamless user experiences.",
  },
  {
    icon: "◈",
    title: "Data-Driven Insights",
    description:
      "Leverage data to refine your strategies, making informed decisions that drive revenue growth.",
  },
  {
    icon: "♧",
    title: "End-to-End Solutions",
    description:
      "From initial awareness to post-purchase loyalty, we offer full-service solutions that guide customers.",
  },
  {
    icon: "▣",
    title: "Video marketing",
    description:
      "Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand.",
  },
];

const insightItems = [
  {
    icon: "✦",
    title: "Market Trends Analysis",
    description: "Predictive insights to guide real estate strategies.",
  },
  {
    icon: "ϟ",
    title: "Targeted Buyer Persona",
    description: "Understand and connect with your ideal property buyers.",
  },
  {
    icon: "⬡",
    title: "Competitor Insights",
    description: "Stand out in the property market with informed strategies.",
  },
  {
    icon: "▣",
    title: "Visual Content Appeal",
    description: "Captivate buyers with appealing visuals and immersive experiences.",
  },
];

const benefits = [
  {
    icon: "☝",
    title: "Call-to-Action Optimization",
    description:
      "Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.",
  },
  {
    icon: "▤",
    title: "Landing Page Efficiency",
    description:
      "Tailored landing pages are designed for maximum property lead conversion with seamless user experiences.",
  },
  {
    icon: "⬡",
    title: "Social Proof Utilization",
    description:
      "Leverage testimonials and success stories from satisfied buyers to build trust and credibility.",
  },
  {
    icon: "▣",
    title: "Mobile-Friendly Experience",
    description:
      "With a responsive design approach, our strategies ensure a seamless browsing experience across all devices.",
  },
];

const expertise = [
  {
    icon: "◉",
    title: "Effective CTAs",
    description:
      "See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.",
  },
  {
    icon: "▤",
    title: "Conversion-Optimized Landing Pages",
    description:
      "Explore a case study where our landing page optimization increased property lead conversion rates by 30%.",
  },
  {
    icon: "⬡",
    title: "Trust Building with Social Proof",
    description:
      "Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates.",
  },
  {
    icon: "✦",
    title: "Mobile-First Success",
    description:
      "Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users.",
  },
];

const faqs = [
  {
    question: "How does Osumare measure campaign success?",
    answer:
      "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
  },
  {
    question: "What makes Osumare different from other agencies?",
    answer:
      "We combine industry knowledge, creative strategy and data-driven marketing to build solutions around your business goals.",
  },
  {
    question: "Can Osumare help improve property inquiries?",
    answer:
      "Yes. Our real-estate-focused marketing strategies are designed to reach relevant audiences, improve landing pages and turn more visitors into qualified inquiries.",
  },
];

function SectionHeading({ title, subtitle }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-container">
      <div className="hero-copy">
        <h1>
          Elevate <span>Real Estate Success</span> with
          <br /> Osumare's Digital Expertise
        </h1>
        <p>
          Tailored Solutions for Thriving in the Digital Real Estate Landscape
        </p>
        <a className="primary-button" href="#contact">
          Get started
        </a>
      </div>
      <img
        className="hero-image"
        src={heroImage}
        alt="Real estate marketing illustration"
        fetchPriority="high"
      />
    </section>
  );
}

function DigitalExpertise() {
  return (
    <section className="digital-expertise section-container">
      <SectionHeading title="Real Estate-Focused Digital Mastery" />
      <div className="two-column expertise-intro">
        <img
          src={expertiseImage}
          alt="Digital marketing growth illustration"
          loading="lazy"
        />
        <div>
          <h3>Unlock the Potential of Digital Real Estate Excellence</h3>
          <p>
            At Osumare, we understand that the real estate landscape demands a
            digital presence that aligns with the intricacies of property
            marketing. Our range of specialized services is meticulously
            designed to catapult your brand's success in the ever-evolving
            digital property market.
          </p>
          <a className="primary-button" href="#contact">
            Get started
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services-section">
      <div className="section-container">
        <SectionHeading
          title="Our Service Offerings"
          subtitle="Strategies that Drive Property Market Excellence"
        />
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <span className="service-icon" aria-hidden="true">
                {service.icon}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
        <div className="center-button">
          <a className="primary-button" href="#contact">
            Get started
          </a>
        </div>
      </div>
    </section>
  );
}

function MarketingInsights() {
  return (
    <section className="marketing-section section-container">
      <SectionHeading
        title="Navigating Real Estate's Digital Landscape"
        subtitle="Insights for Real Estate Marketing Advantage"
      />
      <div className="insights-panel">
        <div className="insight-list">
          {insightItems.map((item) => (
            <article className="insight-card" key={item.title}>
              <span className="insight-icon" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <img
          src={marketingImage}
          alt="Real estate marketing presentation"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function PropertyInquiry() {
  return (
    <section className="property-section section-container">
      <SectionHeading
        title="Driving Property Inquiries to Conversions"
        subtitle="Streamlined Strategies for Real Estate Success"
      />
      <div className="two-column property-intro">
        <img
          src={propertyImage}
          alt="House with magnifying glass illustration"
          loading="lazy"
        />
        <div>
          <h3>Optimized Path to Property Purchase</h3>
          <p>
            In the dynamic realm of real estate, the journey from a property
            inquiry to a successful conversion demands a well-crafted
            approach. At Osumare, we specialize in guiding potential buyers
            through this journey seamlessly, maximizing inquiries-turned-
            conversions with expert strategies.
          </p>
          <a className="primary-button" href="#contact">
            Get started
          </a>
        </div>
      </div>

      <SectionHeading title="Driving Property Inquiries to Conversions" />
      <div className="feature-grid">
        {benefits.map((item) => (
          <article className="feature-card" key={item.title}>
            <span className="feature-icon" aria-hidden="true">
              {item.icon}
            </span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="benefits-section section-container">
      <SectionHeading title="Our Expertise in Action" />
      <div className="feature-grid expertise-grid">
        {expertise.map((item, index) => (
          <article className="feature-card" key={item.title}>
            {index === 0 && expertiseCtaImage ? (
              <img
                className="expertise-image"
                src={expertiseCtaImage}
                alt=""
                loading="lazy"
              />
            ) : (
              <span className="feature-icon" aria-hidden="true">
                {item.icon}
              </span>
            )}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
      <div className="peace-of-mind">
        <h2>Your Peace of Mind</h2>
        <p>
          Through our conversion-focused strategies, we ensure that property
          seekers are not just visitors, but engaged prospects ready to make
          their next move in the real estate market.
        </p>
        <a className="primary-button" href="#contact">
          Get started
        </a>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="section-container">
        <SectionHeading
          title="What Our Pharma Partners Say"
          subtitle="Driving Transformations, One Brand at a Time"
        />
        <div className="testimonial-card">
          <div className="testimonial-video">
            <img
              src={testimonialImage}
              alt="Customer testimonial video thumbnail"
              loading="lazy"
            />
            <button
              className="play-button"
              type="button"
              aria-label="Play testimonial video"
              onClick={() =>
                alert("Add the original testimonial video URL to play it.")
              }
            >
              ▶
            </button>
          </div>
          <div className="testimonial-content">
            <div className="testimonial-person">
              <span className="avatar">T</span>
              <strong>Tabish khan</strong>
            </div>
            <span className="quote-mark" aria-hidden="true">
              ”
            </span>
            <p>
              Osumare's expertise in pharma marketing is unparalleled. Their
              strategies helped us navigate complex regulations while driving
              remarkable growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(2);

  return (
    <section className="faq-section section-container">
      <SectionHeading
        title="Frequently Asked Questions"
        subtitle="Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to engage with your brand."
      />
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <article className="faq-item" key={faq.question}>
              <button
                className={`faq-question ${isOpen ? "active" : ""}`}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{index + 1}. {faq.question}</span>
                <span aria-hidden="true">{isOpen ? "⌃" : "⌄"}</span>
              </button>
              {isOpen && <p className="faq-answer">{faq.answer}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setStatus("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please complete all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9+\s()-]{7,20}$/.test(form.phone)) {
      setStatus("Please enter a valid phone number.");
      return;
    }

    setStatus("Thank you! Your message has been validated.");
    setForm({ name: "", phone: "", email: "", message: "" });
  }

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <SectionHeading
          title="Connect with Our Digital Marketing Experts"
          subtitle="Reach Out for Tailored Strategies and Results-Driven Solutions. Let's Elevate Your Online Presence Together"
        />
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-fields">
            <div className="contact-left">
              <label>
                Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                />
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your Number"
                  autoComplete="tel"
                  inputMode="tel"
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your Email"
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="message-label">
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Enter your Message."
                rows="7"
              />
            </label>
          </div>
          <button className="primary-button form-submit" type="submit">
            Get started
          </button>
          <p className="form-status" role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer-section section-container">
      <div className="footer-card">
        <div className="footer-company">
          <img src={logo} alt="Osumare" className="footer-logo" />
          <p>
            The best digital marketing agency in Pune with a proven track
            record of consistently delivering quality service.
          </p>
          <h3>Address</h3>
          <address>
            Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi, Pune-14,
            Maharashtra, India.
          </address>
          <h3>Contacts</h3>
          <a href="mailto:hello@osumare.in">✉ hello@osumare.in</a>
          <a href="tel:+918459876226">☎ +91 8459 8762 26</a>
        </div>
        <nav className="footer-menu" aria-label="Footer navigation">
          <h3>Menu</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Career</a>
        </nav>
        <div className="footer-social">
          <h3>Social</h3>
          <div className="social-links">
            <a href="https://x.com/" aria-label="X">𝕏</a>
            <a href="https://facebook.com/" aria-label="Facebook">f</a>
            <a href="https://youtube.com/" aria-label="YouTube">▶</a>
            <a href="https://pinterest.com/" aria-label="Pinterest">p</a>
            <a href="https://whatsapp.com/" aria-label="WhatsApp">◉</a>
            <a href="https://instagram.com/" aria-label="Instagram">◎</a>
          </div>
        </div>
      </div>
      <p className="copyright">© 2023 Osumare. All rights reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <main id="home">
      <Hero />
      <div id="about">
        <DigitalExpertise />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="work">
        <MarketingInsights />
        <PropertyInquiry />
        <Benefits />
      </div>
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
