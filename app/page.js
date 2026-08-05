import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <>
      <main className="main">
        <section id="hero" className="hero section dark-background">
          <img
            src="/assets/images/pc-picture.jpg"
            alt="Solomon at work"
            data-aos="fade-in"
            className=""
          />

          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <h2>SOLOMON ADUGNA</h2>
            <p>
              I'm{" "}
              <span
                className="typed"
                data-typed-items="Full Stack Developer, Freelancer"
              >
                Full Stack
              </span>
              <span
                className="typed-cursor typed-cursor--blink"
                aria-hidden="true"
              ></span>
              <span
                className="typed-cursor typed-cursor--blink"
                aria-hidden="true"
              ></span>
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="/resume" className="btn btn-light">
                View Resume
              </a>
              <a href="#portfolio" className="btn btn-outline-light">
                View Portfolio
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="container section-title" data-aos="fade-up">
            <h2>About</h2>
            <p>
              I'm a creative Full Stack Web Developer based in Ethiopia. I'm
              very passionate and dedicated to my work. I'm a self-motivated,
              detail-oriented, and self-starter. I have acquired the skills
              necessary to build great, appealing, and premium websites that
              meet the latest web standards.
            </p>
            <p>
              Detail-orientated Web Developer adept at interpreting blueprints,
              working with others, and meeting production deadlines. Skilled at
              quickly learning new processes, technologies, and machinery.
              Self-motivated with strong organizational and time management
              abilities. Most importantly, I'm constantly trying to learn new
              skills to improve myself and my work.
            </p>
          </div>

          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4 justify-content-center">
              <div className="col-lg-4">
                <img
                  src="/assets/images/sols-pic.jpg"
                  className="img-fluid"
                  alt="Solomon Adugna"
                />
              </div>
              <div className="col-lg-8 content">
                <h2>Freelancer & Full Stack Developer.</h2>
                <p className="fst-italic py-3">
                  I knew I was hooked into the world of software development.
                  Since then, I can't get enough and I have been obsessed with
                  the idea of using software to solve practical problems.
                </p>
                <div className="row">
                  <div className="col-lg-6">
                    <ul>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Birthday:</strong> <span>8 September 2000</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Phone:</strong> <span>+251 902013487</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>City:</strong>{" "}
                        <span>Addis Ababa, Ethiopia</span>
                      </li>
                    </ul>
                  </div>
                  <div className="col-lg-6">
                    <ul>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Age:</strong> <span>25</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Email:</strong>{" "}
                        <span>tegiesolomonadugna5@gmail.com</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" />{" "}
                        <strong>Freelance:</strong>{" "}
                        <span style={{
                          background: "linear-gradient(135deg, #6c63ff, #a78bfa)",
                          color: "#fff",
                          padding: "2px 12px",
                          borderRadius: "50px",
                          fontSize: "13px",
                          fontWeight: 600
                        }}>Available</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="py-3">
                  My specialities include quickly learning new skills and
                  programming languages, problem solving, responsive design
                  principles, website optimization, cross-platform and API
                  managing and the Model View Controller (MVC) method of
                  organizing code.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills section light-background">
          <div className="container section-title" data-aos="fade-up">
            <h2>Skills</h2>
            <p>
              Here's a brief overview of my skills and the value I offer. I'm
              excited to collaborate and achieve great results together.
            </p>
          </div>

          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row skills-content skills-animation">
              <div className="col-lg-6">
                <div className="progress">
                  <span className="skill">
                    <span>HTML</span> <i className="val">95%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="95"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
                <div className="progress">
                  <span className="skill">
                    <span>CSS</span> <i className="val">90%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="90"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
                <div className="progress">
                  <span className="skill">
                    <span>JavaScript</span> <i className="val">80%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
                <div className="progress">
                  <span className="skill">
                    <span>Node.js</span> <i className="val">80%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="progress">
                  <span className="skill">
                    <span>React.js</span> <i className="val">80%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
                <div className="progress">
                  <span className="skill">
                    <span>Next.js</span> <i className="val">80%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
                <div className="progress">
                  <span className="skill">
                    <span>WordPress/CMS</span> <i className="val">70%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="70"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
                <div className="progress">
                  <span className="skill">
                    <span>Database/MySql</span> <i className="val">75%</i>
                  </span>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow="75"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="resume section">
          <div className="container">
            <div className="row">
              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
                <h3 className="resume-title">Summary</h3>
                <div className="resume-item pb-0">
                  <h4>SOLOMON ADUGNA TEGE</h4>
                  <p>
                    <em>
                      Software Engineering student and Full-Stack Developer with
                      experience in React.js, Next.js, Node.js, Express.js,
                      PostgreSQL, and MySQL. Completed a six-month bootcamp at
                      Evangadi Tech focused on full-stack web development.
                    </em>
                  </p>
                  <ul>
                    <li>+251 902 013 487</li>
                    <li>tegiesolomonadugna5@gmail.com</li>
                  </ul>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <a href="/resume" className="btn btn-primary">
                      Open Full Resume
                    </a>
                  </div>
                </div>
                <h3 className="resume-title">Education</h3>
                <div className="resume-item">
                  <h4>B.Sc. in Software Engineering</h4>
                  <h5>2022 – 2027 (Expected)</h5>
                  <p>
                    <em>Adigrat University, Ethiopia — Current 5th Year Student</em>
                  </p>
                </div>
                <div className="resume-item">
                  <h4>Full-Stack Web Application Development Bootcamp</h4>
                  <h5>March 2025 – October 2025</h5>
                  <p>
                    <em>Evangadi Tech (6 Months)</em>
                  </p>
                </div>
              </div>
              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
                <h3 className="resume-title">Projects &amp; Experience</h3>
                <div className="resume-item">
                  <h4>Remote Course Registration System</h4>
                  <h5>Full-Stack Web Development</h5>
                  <h6>React.js · Node.js · Express.js · PostgreSQL</h6>
                  <ul>
                    <li>Built a full-stack app enabling students to register for university courses online.</li>
                    <li>Secure authentication and role-based authorization for students and admins.</li>
                    <li>RESTful APIs with Node.js and Express.js.</li>
                  </ul>
                </div>
                <div className="resume-item">
                  <h4>Personal Portfolio Website</h4>
                  <h5>Personal Project</h5>
                  <h6>Next.js · React.js · Tailwind CSS</h6>
                  <ul>
                    <li>Designed and developed a responsive portfolio to showcase skills and projects.</li>
                    <li>Modern, mobile-friendly UI with optimized performance.</li>
                  </ul>
                </div>
                <h3 className="resume-title">Core Competencies</h3>
                <div className="resume-item">
                  <h6>
                    Creative Problem Solving | RESTful API Design | Version Control (Git) |
                    Responsive Design | Database Management | Team Collaboration
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="portfolio section light-background">
          <div className="container section-title" data-aos="fade-up">
            <h2>Portfolio</h2>
            <p>
              I create modern, responsive, and scalable web solutions for
              businesses, startups, and individuals. Here are a few of the areas
              I focus on.
            </p>
          </div>
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4">
              <div className="col-lg-4 col-md-6">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h4 className="card-title">Business Websites</h4>
                    <p className="card-text">
                      Professional websites with strong branding, SEO setup, and
                      smooth user experience for companies and personal brands.
                    </p>
                    <p className="mb-0">
                      <strong>Stack:</strong> HTML, CSS, JavaScript, Bootstrap
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h4 className="card-title">Full-Stack Web Apps</h4>
                    <p className="card-text">
                      Custom dashboards, content systems, and interactive
                      platforms built for daily business operations and customer
                      engagement.
                    </p>
                    <p className="mb-0">
                      <strong>Stack:</strong> React, Node.js, Express, MySQL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h4 className="card-title">Freelancer Solutions</h4>
                    <p className="card-text">
                      Fast-turnaround web development for startups and
                      freelancers, including landing pages, portfolios, and
                      online presence tools.
                    </p>
                    <p className="mb-0">
                      <strong>Focus:</strong> Responsive design, performance,
                      and clean code
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="services section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Services</h2>
            <p>
              I provide modern web solutions designed to help businesses and
              individuals grow online with confidence.
            </p>
          </div>
          <div className="container">
            <div className="row gy-4">
              {[
                {
                  title: "Web Development",
                  icon: "bi-code-slash",
                  description:
                    "Responsive and modern websites tailored for portfolios, businesses, and startups.",
                },
                {
                  title: "Full-Stack Applications",
                  icon: "bi-layers",
                  description:
                    "Custom web apps with interactive features, APIs, and database-backed functionality.",
                },
                {
                  title: "Freelance Support",
                  icon: "bi-person-check",
                  description:
                    "Fast, reliable development support for clients who need professional online presence and digital tools.",
                },
                {
                  title: "UI/UX Improvements",
                  icon: "bi-palette",
                  description:
                    "Clean layouts and user-friendly interfaces that make websites easier to navigate and more engaging.",
                },
                {
                  title: "Maintenance & Updates",
                  icon: "bi-wrench-adjustable",
                  description:
                    "Ongoing website updates, performance improvements, and feature additions as your needs grow.",
                },
                // {
                //   title: "Consultation",
                //   icon: "bi-chat-dots",
                //   description:
                //     "Guidance on choosing the right web technology, structure, and features for your project.",
                // },
              ].map((service) => (
                <div
                  key={service.title}
                  className="col-lg-4 col-md-6 service-item d-flex"
                  data-aos="fade-up"
                >
                  <div style={{ width: "100%" }}>
                    <div style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: "linear-gradient(135deg, rgba(108,99,255,0.12), rgba(167,139,250,0.18))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 16
                    }}>
                      <i className={`bi ${service.icon}`} style={{ fontSize: 24, color: "#6c63ff" }} />
                    </div>
                    <h4 className="title">
                      <a href="#" className="stretched-link">
                        {service.title}
                      </a>
                    </h4>
                    <p className="description">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Contact</h2>
          </div>
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4">
              <div className="col-lg-5">
                <div className="info-wrap">
                  <div
                    className="info-item d-flex"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <i className="bi bi-geo-alt flex-shrink-0" />
                    <div>
                      <h3>Address</h3>
                      <p>Bole Medhanialem, Addis Ababa, Ethiopia</p>
                    </div>
                  </div>
                  <div
                    className="info-item d-flex"
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    <i className="bi bi-telephone flex-shrink-0" />
                    <div>
                      <h3>Call me</h3>
                      <p>+251 902013487</p>
                    </div>
                  </div>
                  <div
                    className="info-item d-flex"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    <i className="bi bi-envelope flex-shrink-0" />
                    <div>
                      <h3>Email me</h3>
                      <p>tegiesolomonadugna5@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="footer position-relative light-background">
        <div className="container">
          <div className="copyright text-center ">
            <p>
              © <span>Copyright</span>{" "}
              <strong className="px-1 sitename">sols Portfolio</strong>{" "}
              <span>All Rights Reserved</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
