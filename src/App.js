import { useState } from "react";
import "./App.css";

const NAV_LINKS = ["Home", "About", "Services", "Portfolio", "Contact"];

const SERVICES = [
  { icon: "🌐", title: "Website Design", desc: "Modern, responsive websites that make your brand stand out online." },
  { icon: "📱", title: "App Development", desc: "Custom web and mobile applications tailored to your business needs." },
  { icon: "🛒", title: "eCommerce Solutions", desc: "Powerful and secure platforms to grow your online business." },
  { icon: "💍", title: "Matrimony Applications", desc: "Feature-rich matchmaking platforms that connect people." },
  { icon: "📣", title: "Digital Marketing", desc: "Result-driven strategies to grow your brand visibility." },
  { icon: "🎨", title: "Media Design", desc: "Creative designs that communicate your message and leave an impression." },
  { icon: "🤖", title: "AI Solutions", desc: "Intelligent automation solutions to transform your business." },
  { icon: "🎓", title: "Career Training", desc: "Kickstart your career with expert guidance and hands-on projects." },
];

const STATS = [
  { value: "100+", label: "Projects Delivered" },
  { value: "100+", label: "Happy Clients" },
  { value: "50+", label: "Industries" },
  { value: "16+", label: "Years Experience" },
];

const TESTIMONIALS = [
  { name: "AAchiees Mineral Water", location: "Tamilnadu", text: "EGS delivered a clean, scalable web solution with impressive speed. Their focus on UI/UX and backend performance truly stands out." },
  { name: "Spryntas Software Solution", location: "Tamilnadu", text: "Professional communication and timely delivery. The team handled complex requirements smoothly and exceeded expectations." },
  { name: "Sneha Iyer", location: "Product Owner", text: "Our mobile app was developed with precision. Smooth performance and excellent user experience across devices." },
];

const TECH = ["React", "Node.js", "Flutter", "Python", "Angular", "Vue", "MySQL", ".NET", "AWS", "MongoDB", "Firebase", "Docker"];

function App() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">
          <div className="logo-badge">EGS</div>
          <span className="logo-text">Software Solutions</span>
        </div>
        <div className="navbar-links">
          {NAV_LINKS.map(l => (
            <a key={l} href="#" className="nav-link">{l}</a>
          ))}
        </div>
        <a href="#contact" className="nav-cta">Get a Quote</a>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-orb" />
        <p className="hero-tag">A UNIT OF EL SHADDAI GLOBAL SOLUTIONS PVT LTD</p>
        <h1 className="hero-title">EGS Software Solutions</h1>
        <p className="hero-subtitle">INNOVATE · TRANSFORM · GROW</p>
        <p className="hero-desc">
          We deliver smart, scalable and result-driven IT solutions that help businesses grow in the digital era.
        </p>
        <div className="hero-buttons">
          <a href="#services" className="btn-primary">Explore Services</a>
          <a href="#contact" className="btn-outline">Get Started</a>
        </div>
        <div className="stats-row">
          {STATS.map(s => (
            <div key={s.label} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services-section">
        <p className="section-tag">OUR SERVICES</p>
        <h2 className="section-title">Smart Solutions for Every Business</h2>
        <div className="services-grid">
          {SERVICES.map(s => (
            <div key={s.title} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <h3 className="service-name">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="tech-section">
        <p className="section-tag">OUR TECHNOLOGY STACK</p>
        <h2 className="section-title white">Technologies We Work With</h2>
        <div className="tech-pills">
          {TECH.map(t => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <p className="section-tag">CLIENT TESTIMONIALS</p>
        <h2 className="section-title">Real Feedback from Our Clients</h2>
        <div className="testimonial-card">
          <div className="quote-mark">"</div>
          <p className="testimonial-text">{TESTIMONIALS[activeTestimonial].text}</p>
          <div className="testimonial-name">{TESTIMONIALS[activeTestimonial].name}</div>
          <div className="testimonial-location">{TESTIMONIALS[activeTestimonial].location}</div>
          <div className="stars">★★★★★</div>
        </div>
        <div className="dots">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === activeTestimonial ? "dot-active" : ""}`}
              onClick={() => setActiveTestimonial(i)}
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="cta-section">
        <h2 className="cta-title">Ready to Grow Your Business?</h2>
        <p className="cta-desc">Tell us about your idea and we'll get back within one working day.</p>
        <div className="cta-buttons">
          <a href="tel:+918220001005" className="btn-primary">📞 Call Us Now</a>
          <a href="mailto:info@egssoftwaresolutions.com" className="btn-outline">✉️ Email Us</a>
        </div>
        <p className="cta-info">Mon–Sat · 9:30 AM – 9:00 PM · Tiruchirappalli, Tamil Nadu</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 EGS Software Solutions. All rights reserved. · Crafted with care · Innovate. Transform. Grow.
      </footer>

    </div>
  );
}

export default App;