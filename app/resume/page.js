export default function Resume() {
  return (
    <main className="main">
      <section className="section py-5">
        <div className="container">
          <div className="resume-card">

            {/* Header */}
            <div className="resume-header mb-4">
              <h1>SOLOMON ADUGNA TEGE</h1>
              <p className="resume-role">Full-Stack Developer</p>
              <div className="resume-contact-row">
                <span><i className="bi bi-envelope me-1" />tegiesolomonadugna5@gmail.com</span>
                <span><i className="bi bi-telephone me-1" />+251 902 013 487</span>
                <span><i className="bi bi-geo-alt me-1" />Addis Ababa, Ethiopia</span>
                <span>
                  <i className="bi bi-github me-1" />
                  <a href="https://github.com/soladu1" target="_blank" rel="noopener noreferrer">github.com/soladu1</a>
                </span>
                <span>
                  <i className="bi bi-globe me-1" />
                  <a href="https://solportifolio.vercel.app" target="_blank" rel="noopener noreferrer">solportifolio.vercel.app</a>
                </span>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="resume-section">
              <h2 className="resume-section-title">Professional Summary</h2>
              <p>
                Software Engineering student and Full-Stack Developer with experience developing
                full-stack web applications using HTML5, CSS3, Tailwind CSS, JavaScript (ES6+),
                React.js, Next.js, Node.js, Express.js, PostgreSQL, and MySQL. Completed an
                intensive six-month Full-Stack Web Application Development Bootcamp at Evangadi
                Tech, gaining hands-on experience in frontend and backend development, RESTful
                API design, database management, and version control using Git and GitHub.
                Passionate about building scalable, maintainable, and high-performance web
                applications.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="resume-section">
              <h2 className="resume-section-title">Technical Skills</h2>
              <div className="resume-skills-grid">
                {[
                  "HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)",
                  "React.js", "Next.js", "Node.js", "Express.js",
                  "PostgreSQL", "MySQL", "Git", "GitHub",
                ].map((skill) => (
                  <span key={skill} className="resume-skill-badge">{skill}</span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="resume-section">
              <h2 className="resume-section-title">Education</h2>

              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>B.Sc. in Software Engineering</h3>
                  <span className="resume-badge">2022 – 2027 (Expected)</span>
                </div>
                <p className="resume-org">Adigrat University, Ethiopia</p>
                <p>Current 5th Year Student</p>
              </div>

              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>Full-Stack Web Application Development Bootcamp</h3>
                  <span className="resume-badge">March 2025 – October 2025 (6 Months)</span>
                </div>
                <p className="resume-org">Evangadi Tech</p>
                <ul>
                  <li>Completed an intensive, project-based full-stack web development bootcamp.</li>
                  <li>Built responsive and scalable full-stack web applications using modern technologies.</li>
                  <li>Gained hands-on experience with frontend development using HTML5, CSS3, Tailwind CSS, JavaScript (ES6+), React.js, and Next.js.</li>
                  <li>Applied Git and GitHub for version control and collaborative development.</li>
                  <li>Worked on real-world projects following modern software development practices.</li>
                </ul>
              </div>
            </div>

            {/* Projects & Experience */}
            <div className="resume-section">
              <h2 className="resume-section-title">Projects &amp; Experience</h2>

              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>Remote Course Registration System</h3>
                  <span className="resume-badge">Full-Stack Web Development</span>
                </div>
                <p className="resume-tech">
                  <strong>Technologies:</strong> React.js, Node.js, Express.js, PostgreSQL
                </p>
                <ul>
                  <li>Developed a full-stack web application that enables students to register for university courses online.</li>
                  <li>Built secure authentication and role-based authorization for students and administrators.</li>
                  <li>Designed responsive user interfaces using React.js.</li>
                  <li>Developed RESTful APIs with Node.js and Express.js.</li>
                  <li>Managed student, course, and registration records using PostgreSQL.</li>
                </ul>
              </div>

              <div className="resume-item">
                <div className="resume-item-header">
                  <h3>Personal Portfolio Website</h3>
                  <span className="resume-badge">Personal Project</span>
                </div>
                <p className="resume-tech">
                  <strong>Technologies:</strong> Next.js, React.js, Tailwind CSS
                </p>
                <ul>
                  <li>Designed and developed a responsive personal portfolio website to showcase technical skills, projects, and professional experience.</li>
                  <li>Implemented a modern, mobile-friendly user interface with optimized performance.</li>
                </ul>
              </div>
            </div>

            {/* Languages */}
            <div className="resume-section">
              <h2 className="resume-section-title">Languages</h2>
              <ul>
                <li><strong>English</strong> — Professional Working Proficiency</li>
                <li><strong>Amharic</strong> — Native / Bilingual Proficiency</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="resume-section d-flex flex-wrap gap-3">
              <a
                href="/assets/images/Solomon_Adugna_CV.pdf"
                download
                className="btn btn-primary"
              >
                <i className="bi bi-download me-2" />Download CV
              </a>
              <a href="/" className="btn btn-outline-primary">
                <i className="bi bi-arrow-left me-2" />Back to Portfolio
              </a>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
