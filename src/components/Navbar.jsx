import React, { useState, useEffect } from 'react';
import './Navbar.css';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeItem, setActiveItem] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll to enhance glassmorphism header on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press or window resize
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveItem(item.name);
    setIsMobileMenuOpen(false);

    const targetId = item.href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Graceful fallback for future sections
      window.history.pushState(null, '', item.href);
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-container">
        {/* Brand / Logo */}
        <a 
          href="#home" 
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, { name: 'Home', href: '#home' })}
          aria-label="Gokul Raj Home"
        >
          <span className="brand-text">
            GOKUL <span className="brand-accent">RAJ</span>
          </span>
          <span className="brand-dot" aria-hidden="true" />
        </a>

        {/* Desktop Navigation Links */}
        <ul className="navbar-links" role="menubar">
          {navItems.map((item) => {
            const isActive = activeItem === item.name;
            return (
              <li key={item.name} role="none" className="nav-item">
                <a
                  href={item.href}
                  role="menuitem"
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-label">{item.name}</span>
                  {isActive && <span className="active-glow-pill" layoutId="activePill" />}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className={`hamburger-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
        >
          <span className="hamburger-line top-line" />
          <span className="hamburger-line mid-line" />
          <span className="hamburger-line bot-line" />
        </button>

        {/* Mobile Menu Backdrop & Drawer */}
        <div 
          className={`mobile-backdrop ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />

        <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-header">
            <span className="mobile-drawer-title">Navigation</span>
            <div className="mobile-drawer-tag">PORTFOLIO</div>
          </div>
          <ul className="mobile-links">
            {navItems.map((item, index) => {
              const isActive = activeItem === item.name;
              return (
                <li 
                  key={item.name} 
                  className="mobile-item"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <a
                    href={item.href}
                    className={`mobile-link ${isActive ? 'active' : ''}`}
                    onClick={(e) => handleNavClick(e, item)}
                  >
                    <span className="mobile-item-index">0{index + 1}</span>
                    <span className="mobile-item-name">{item.name}</span>
                    {isActive && <span className="mobile-active-dot" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
