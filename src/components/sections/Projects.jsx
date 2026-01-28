import './Section.css'

const Projects = () => {
  const projects = [
    {
      id: 1,
      name: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React and Node.js',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      status: 'Live',
    },
    {
      id: 2,
      name: 'Task Management App',
      description: 'Collaborative task management with real-time updates',
      tech: ['React', 'Socket.io', 'PostgreSQL'],
      status: 'In Development',
    },
    {
      id: 3,
      name: 'Weather Dashboard',
      description: 'Beautiful weather visualization with interactive maps',
      tech: ['Vue.js', 'D3.js', 'OpenWeather API'],
      status: 'Live',
    },
    {
      id: 4,
      name: 'Social Media Analytics',
      description: 'Analytics platform for social media insights',
      tech: ['React', 'Python', 'Chart.js'],
      status: 'Live',
    },
  ]

  return (
    <div className="section-content">
      <div className="section-header">
        <h1>Projects</h1>
        <p className="subtitle">Featured Work & Case Studies</p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <h3>{project.name}</h3>
              <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                {project.status}
              </span>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects

