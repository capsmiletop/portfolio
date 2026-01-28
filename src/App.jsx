import { useState } from 'react'
import MenuBar from './components/MenuBar'
import Dock from './components/Dock'
import Window from './components/Window'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Contact from './components/sections/Contact'
import './App.css'

function App() {
  const [windows, setWindows] = useState([
    { id: 'about', title: 'About Me', component: About, minimized: false, zIndex: 1, x: 100, y: 100 },
    { id: 'projects', title: 'Projects', component: Projects, minimized: false, zIndex: 2, x: 150, y: 150 },
  ])

  const openWindow = (id, title, component) => {
    const existingWindow = windows.find(w => w.id === id)
    if (existingWindow) {
      // Bring to front
      setWindows(windows.map(w => 
        w.id === id 
          ? { ...w, minimized: false, zIndex: Math.max(...windows.map(w => w.zIndex)) + 1 }
          : w
      ))
    } else {
      setWindows([...windows, {
        id,
        title,
        component,
        minimized: false,
        zIndex: Math.max(...windows.map(w => w.zIndex), 0) + 1,
        x: 100 + windows.length * 50,
        y: 100 + windows.length * 50,
      }])
    }
  }

  const closeWindow = (id) => {
    setWindows(windows.filter(w => w.id !== id))
  }

  const minimizeWindow = (id) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, minimized: !w.minimized } : w
    ))
  }

  const updateWindowPosition = (id, x, y) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, x, y } : w
    ))
  }

  const bringToFront = (id) => {
    const maxZ = Math.max(...windows.map(w => w.zIndex))
    setWindows(windows.map(w => 
      w.id === id ? { ...w, zIndex: maxZ + 1 } : w
    ))
  }

  const dockApps = [
    { id: 'about', name: 'About', icon: '👤', component: About },
    { id: 'projects', name: 'Projects', icon: '💼', component: Projects },
    { id: 'skills', name: 'Skills', icon: '⚡', component: Skills },
    { id: 'contact', name: 'Contact', icon: '📧', component: Contact },
  ]

  return (
    <div className="macos-desktop">
      <MenuBar />
      <div className="desktop-content">
        {windows
          .filter(w => !w.minimized)
          .map(window => (
            <Window
              key={window.id}
              id={window.id}
              title={window.title}
              x={window.x}
              y={window.y}
              zIndex={window.zIndex}
              onClose={() => closeWindow(window.id)}
              onMinimize={() => minimizeWindow(window.id)}
              onDrag={(x, y) => updateWindowPosition(window.id, x, y)}
              onFocus={() => bringToFront(window.id)}
            >
              <window.component />
            </Window>
          ))}
      </div>
      <Dock apps={dockApps} onAppClick={openWindow} />
    </div>
  )
}

export default App

