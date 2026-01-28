import { useState } from 'react'
import './Dock.css'

const Dock = ({ apps, onAppClick }) => {
  const [hoveredApp, setHoveredApp] = useState(null)

  return (
    <div className="dock">
      <div className="dock-container">
        {apps.map((app) => (
          <div
            key={app.id}
            className={`dock-item ${hoveredApp === app.id ? 'hovered' : ''}`}
            onMouseEnter={() => setHoveredApp(app.id)}
            onMouseLeave={() => setHoveredApp(null)}
            onClick={() => onAppClick(app.id, app.name, app.component)}
            title={app.name}
          >
            <div className="dock-icon">{app.icon}</div>
            <div className="dock-label">{app.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dock

