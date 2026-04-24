import React from "react";

function Projects() {
  const projects = [
    {
      title: "E-Commerce App",
      desc: "Shopping cart using Context API & Reducer",
    },
    {
      title: "Movie Search App",
      desc: "API-based dynamic movie search",
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio using React",
    },
  ];

  return (
    <section id="projects" className="section">
      <h1>Projects</h1>
      <div className="grid">
        {projects.map((p, i) => (
          <div className="card" key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
