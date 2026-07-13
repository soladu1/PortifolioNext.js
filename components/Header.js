"use client";

import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header id="header" className="header dark-background d-flex flex-column">
      <i className="header-toggle d-xl-none bi bi-list" />

      <div className="profile-img">
        <img
          src="/assets/images/sols-pic.jpg"
          alt="Solomon Adugna"
          className="img-fluid rounded-circle"
        />
      </div>

      <a
        href="/"
        className="logo d-flex align-items-center justify-content-center"
      >
        <h1 className="sitename">SOLOMON ADUGNA</h1>
      </a>

      <div className="social-links text-center">
        <a
          href="https://www.linkedin.com/in/solomon-adugna-45416a308/"
          className="linkedin"
          title="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-linkedin" />
        </a>
        <a
          href="https://github.com/soladu1"
          className="github"
          title="GitHub"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-github" />
        </a>
        <a
          href="mailto:tegiesolomonadugna5@gmail.com"
          className="email"
          title="Email"
        >
          <i className="bi bi-envelope-fill" />
        </a>
      </div>

      <nav id="navmenu" className="navmenu">
        <ul>
          <li>
            <a href="/#hero" className="active">
              <i className="bi bi-house navicon" />
              Home
            </a>
          </li>
          <li>
            <a href="/#about">
              <i className="bi bi-person navicon" /> About
            </a>
          </li>
          <li>
            <a href="/#resume">
              <i className="bi bi-file-earmark-text navicon" /> Resume
            </a>
          </li>
          <li>
            <a href="/#portfolio">
              <i className="bi bi-images navicon" /> Portfolio
            </a>
          </li>
          <li>
            <a href="/#services">
              <i className="bi bi-hdd-stack navicon" /> Services
            </a>
          </li>
          <li>
            <a href="/#contact">
              <i className="bi bi-envelope navicon" /> Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Theme toggle — sits at the bottom of the sidebar */}
      <div className="theme-toggle-wrap">
        <ThemeToggle />
      </div>
    </header>
  );
}
