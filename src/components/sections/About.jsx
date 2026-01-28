import './Section.css'

const About = () => {
  return (
    <div className="section-content">
      <div className="section-header">
        <h1>About Me</h1>
        <p className="subtitle">Developer & Creative Technologist</p>
      </div>
      <div className="section-body">
        <div className="profile-section">
          <div className="avatar">👨‍💻</div>
          <p>
            Welcome to my macOS-themed portfolio! I'm a passionate developer who loves creating
            beautiful, interactive experiences. This portfolio showcases my work in a familiar
            macOS interface.
          </p>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <strong>Location</strong>
            <span>San Francisco, CA</span>
          </div>
          <div className="info-item">
            <strong>Experience</strong>
            <span>5+ Years</span>
          </div>
          <div className="info-item">
            <strong>Focus</strong>
            <span>Frontend & UI/UX</span>
          </div>
          <div className="info-item">
            <strong>Status</strong>
            <span>Available for hire</span>
          </div>
        </div>
        <div className="bio">
          <h2>Bio</h2>
          <p>
            I specialize in building modern web applications with React, TypeScript, and cutting-edge
            design systems. My passion lies in creating intuitive user experiences that blend
            functionality with aesthetic appeal.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies, contributing to open-source
            projects, or sharing knowledge with the developer community.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About

