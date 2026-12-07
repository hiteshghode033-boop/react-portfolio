


function Projects() {
  const projects = [
    {
      title: "Agriculture & Organic Farming Website",
      description:
        "A responsive website for agriculture and organic farming with product search, filters and shopping cart.",
      technologies: "HTML, CSS, JavaScript"
    },
    {
      title: "BiteBox Food Delivery Website",
      description:
        "A food delivery website with an attractive user interface and responsive design.",
      technologies: "HTML, CSS, JavaScript, Bootstrap"
    },
    {
      title: "Expense Tracker",
      description:
        "A web application to manage daily expenses and track spending using Local Storage.",
      technologies: "HTML, CSS, Bootstrap, JavaScript"
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <h2>My <span>Projects</span></h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <h4>{project.technologies}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
