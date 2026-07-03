export default function Resume() {
  return (
    <main className="main">
      <section className="section py-5">
        <div className="container">
          <div className="resume-card">
            <h1>SOLOMON ADUGNA</h1>
            <p className="muted">
              Full Stack Developer | Freelancer | Web Solution Specialist
            </p>
            <p>
              Passionate about building responsive, modern, and scalable web
              applications with clean code and strong user experience.
            </p>

            <div className="section">
              <h2>Professional Summary</h2>
              <p>
                I am a full-stack developer with experience creating websites,
                web applications, and digital solutions for individuals,
                startups, and businesses.
              </p>
            </div>

            <div className="section">
              <h2>Skills</h2>
              <ul>
                <li>
                  Frontend: HTML, CSS, JavaScript, Bootstrap, React, Next.js
                </li>
                <li>Backend: Node.js, Express, REST APIs</li>
                <li>Database: MySQL, MongoDB basics</li>
                <li>Tools: Git, VS Code, Figma basics, WordPress</li>
              </ul>
            </div>

            <div className="section">
              <h2>Experience</h2>
              <h3>Freelance Developer</h3>
              <p className="muted">2023 - Present</p>
              <ul>
                <li>
                  Built responsive websites and portfolio pages for clients.
                </li>
                <li>
                  Developed full-stack web solutions with modern UI and
                  functionality.
                </li>
                <li>
                  Delivered projects with attention to quality, speed, and
                  communication.
                </li>
              </ul>
            </div>

            <div className="section">
              <h2>Education</h2>
              <p>
                Bachelor of Science in Software Engineering — Adigrat
                University, Ethiopia (2022 - Present)
              </p>
            </div>

            <div className="section">
              <h2>Contact</h2>
              <p>Email: tegiesolomonadugna5@gmail.com</p>
              <p>Phone: +251 902013487</p>
              <p>Location: Addis Ababa, Ethiopia</p>
            </div>

            <div className="section">
              <a href="/" className="btn btn-primary">
                Back to Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
