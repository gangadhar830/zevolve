import "./css/Navbar.css";
import "./css/Home.css";
import "./css/Product.css";
import "./css/Features.css";
import "./css/Footer.css";  
import "./css/Showcase.css";
import "./css/WorkflowSection.css";
import {
  FaArrowsAltV,
  FaCog,
  FaGem,
  FaHome,
  FaDumbbell,
  FaShieldAlt,
} from "react-icons/fa";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaComment,
} from "react-icons/fa";

import { useState } from "react";
function App() {
  return (
  <>
  <Navbar/>
  <Home/>
  <Showcase/>
  <Features/>
  <WorkflowSection/>
  <Products/>
  <Footer/>
  </>
  );
}


function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="/zevolve.webp" alt="logoimage" />
        <span>Zevolve</span>
      </div>

    <div className="nav-links">
      <ul>
        <li>Home</li>
        <li>Services</li>
        <li className="dropdown">
          <p onClick={() => setOpen(!open)} className="drop-btn">
            Products
          </p>

          {open && (
            <div className="dropdown-menu">
              <div className="dropdown-item">Item1</div>
              <div className="dropdown-item">Item2</div>
            </div>
          )}
        </li>

        <li>About</li>
      </ul>
        </div>

      <button className="contact-btn">Contact</button>
    </nav>
  );
}

function Home() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Zevolve Workspace</h1>
        <p>Designed to Move You</p>

        <div className="buttons">
          <button>Explore More</button>
        </div>
      </div>
    </div>
  );
}

function Products() {
  const products = [
    {
      id: 1,
      name: "Ergo Chair",
      image: "/chair.jpg",
    },
    {
      id: 2,
      name: "Standing Desk",
      image: "/table.jpg",
    },
    {
      id: 3,
      name: "Sofa",
      image: "/sofa.jpg",
    },
    {
      id: 4,
      name: "Functional Chair",
      image: "/functionalchair.jpg",
    },
    {
      id: 5,
      name: "relaxation chair",
      image: "/relaxchair.jpg",
    },
  ];

  return (
    <section className="products-section">
      <h2>Explore Our Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <button>View Product</button>
          </div>
        ))}
      </div>
    </section>
  );
}


 
function Features() {
  const features = [
  {
    id: "01",
    title: "Height Adjustment",
    subtitle: "72mm – 1200mm",
    description: "Smooth height control with memory presets.",
    icon: <FaArrowsAltV />,
  },
  {
    id: "02",
    title: "Dual Motor System",
    subtitle: "6000N lifting force",
    description: "Silent and stable dual motor movement.",
    icon: <FaCog />,
  },
  {
    id: "03",
    title: "Premium Materials",
    subtitle: "Aircraft-grade aluminum",
    description: "Strong steel frame and premium tabletop.",
    icon: <FaGem />,
  },
  {
    id: "04",
    title: "Home & Office Use",
    subtitle: "Certified",
    description: "Designed for both work and home spaces.",
    icon: <FaHome />,
  },
  {
    id: "05",
    title: "Load Capacity",
    subtitle: "Up to 120kg",
    description: "Supports heavy workstation setups.",
    icon: <FaDumbbell />,
  },
  {
    id: "06",
    title: "7-Year Warranty",
    subtitle: "Protected",
    description: "Long-term warranty support included.",
    icon: <FaShieldAlt />,
  },
];

  return (
    <section className="features-section">
      <div className="features-container">
        <div className="features-header">
          <h2 className="features-title">
            Engineered for <span>Excellence</span>
          </h2>

          <p className="features-subtitle">
            Built with precision engineering and ergonomic design.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div className="feature-card" key={feature.id}>
              <span className="card-number">{feature.id}</span>

              <div className="card-icon">{feature.icon}</div>

              <h3 className="card-title">{feature.title}</h3>
              <p className="card-subtitle">{feature.subtitle}</p>
              <p className="card-description">{feature.description}</p>

              <div className="card-border-line"></div>
            </div>
          ))}
        </div>

        <div className="features-cta">
          <a href="#shop" className="cta-link">
            Explore all models →
          </a>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const features = [
    {
      title: "Smooth Height Adjustment",
      desc: "Adjust seamlessly between sitting and standing positions.",
      image: "/height.jpg",
    },
    {
      title: "Digital Keypad",
      desc: "Save custom presets with smart memory control.",
      image: "/keypad.jpg",
    },
    {
      title: "Tilting Mechanism",
      desc: "Tilt surface for drafting, reading, and ergonomic posture.",
      image: "/tilt.jpg",
    },
    {
      title: "Ergonomic Benefits",
      desc: "Built to improve posture and workspace comfort.",
      image: "/benefits.jpg",
    },
  ];

  return (
    <section className="showcase-section">
      <h2>Engineered for Modern Workspaces</h2>

      <div className="showcase-grid">
        <div className="feature-card small">
          <img src={features[0].image} alt="" />
          <div className="overlay">
            <h3>{features[0].title}</h3>
            <p>{features[0].desc}</p>
          </div>
        </div>

        
        <div className="center-product">
          <img src="/ergonomics.png" alt="desk" />
        </div>

        <div className="feature-card small">
          <img src={features[1].image} alt="" />
          <div className="overlay">
            <h3>{features[1].title}</h3>
            <p>{features[1].desc}</p>
          </div>
        </div>

        <div className="feature-card small">
          <img src={features[2].image} alt="" />
          <div className="overlay">
            <h3>{features[2].title}</h3>
            <p>{features[2].desc}</p>
          </div>
        </div>

        <div className="feature-card small">
          <img src={features[3].image} alt="" />
          <div className="overlay">
            <h3>{features[3].title}</h3>
            <p>{features[3].desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkflowSection() {
  const steps = [
    {
      title: "Start Your Morning",
      desc: "Begin seated with your perfect ergonomic posture and saved memory preset.",
    },
    {
      title: "Switch to Standing",
      desc: "One-touch motorized adjustment smoothly lifts your desk in seconds.",
    },
    {
      title: "Stay Productive",
      desc: "Reduce fatigue, improve blood flow, and maintain better focus all day.",
    },
    {
      title: "End Strong",
      desc: "Return to your preferred height and keep your workspace organized.",
    },
  ];

  return (
    <section className="workflow-section">
      <div className="workflow-header">
        <p>WORKFLOW EXPERIENCE</p>
        <h2>Designed Around Your Day</h2>
      </div>

      <div className="timeline">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
          >
            <div className="timeline-card">
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-column">
          <h3>Useful Links</h3>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Products</li>
            <li>Services</li>
            <li>Legal</li>
            <li>Contact us</li>
          </ul>
        </div>

        <div className="footer-column about">
          <h3>About us</h3>
          <p>
            ZEVOLVE creates premium adjustable desks designed to support
            movement, posture and long-term well-being.
          </p>

          <p>
            We are a purpose-led team inspired by real experiences. Our mission
            is to create workspaces that care for people.
          </p>
        </div>

        <div className="footer-column">
          <h3>Connect with us</h3>

          <p><FaComment /> Contact us</p>
          <p><FaEnvelope /> evolvedesk.in@gmail.com</p>
          <p><FaPhoneAlt /> +91 9989124466</p>

          <div className="social-icons">
            <span><FaFacebookF /></span>
            <span>X</span>
            <span><FaLinkedinIn /></span>
            <span>⌂</span>
          </div>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <div>
          English (IN) | हिंदी | తెలుగు
        </div>

        <div>Copyright © Zevolve</div>
      </div>
    </footer>
  );
}


export default App;
