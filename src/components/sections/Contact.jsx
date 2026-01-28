import './Section.css'

const Contact = () => {
  return (
    <div className="section-content">
      <div className="section-header">
        <h1>Contact</h1>
        <p className="subtitle">Let's Connect & Collaborate</p>
      </div>
      <div className="contact-container">
        <div className="contact-methods">
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div className="contact-details">
              <h3>Email</h3>
              <a href="mailto:hello@portfolio.dev">hello@portfolio.dev</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">💼</div>
            <div className="contact-details">
              <h3>LinkedIn</h3>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/yourprofile
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">🐙</div>
            <div className="contact-details">
              <h3>GitHub</h3>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                github.com/yourusername
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">🐦</div>
            <div className="contact-details">
              <h3>Twitter</h3>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                @yourhandle
              </a>
            </div>
          </div>
        </div>
        <div className="contact-form">
          <h2>Send a Message</h2>
          <form>
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="your.email@example.com" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Your message here..."></textarea>
            </div>
            <button type="submit" className="submit-button">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact

