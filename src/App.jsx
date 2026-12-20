
import { useState } from 'react';
import './App.css';
import Slider from './Slider';
import Contact from './Contact';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <h2 className="logo">DevSpace.</h2>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#features" onClick={closeMenu}>Features</a></li>
        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
      </ul>

      <a href="#contact" className="nav-button">Get in Touch</a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="tagline">WELCOME TO DEVSPACE</p>
        <h1>
          Build Better
          <span> Digital Experiences.</span>
        </h1>
        <p className="hero-text">
          Learn modern frontend development through simple,
          practical and creative solutions.
        </p>
        <a href="#features" className="main-button">Explore More</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <p className="section-label">ABOUT US</p>
      <h2>Creating Better Web Experiences</h2>
      <p>
        Good frontend development is more than writing code.
        It is about creating websites that are simple,
        responsive, accessible and easy to use.
      </p>
    </section>
  );
}

function Features() {
  const features = [
    {
      number: '01',
      title: 'Responsive Design',
      description: 'Create layouts that work smoothly on different screen sizes.'
    },
    {
      number: '02',
      title: 'Smooth Animations',
      description: 'Add simple transitions to make websites feel interactive.'
    },
    {
      number: '03',
      title: 'Clean Components',
      description: 'Organize your code into reusable React components.'
    }
  ];

  return (
    <section className="features" id="features">
      <p className="section-label">WHAT WE FOCUS ON</p>
      <h2>Frontend Best Practices</h2>

      <div className="feature-list">
        {features.map((feature) => (
          <div className="feature-card" key={feature.number}>
            <span>{feature.number}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 DevSpace. All rights reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Slider />
      <Features />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
