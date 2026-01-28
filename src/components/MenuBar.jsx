import { useState } from 'react'
import './MenuBar.css'

const MenuBar = () => {
  const [activeMenu, setActiveMenu] = useState(null)

  const menus = [
    {
      name: 'Portfolio',
      items: [
        { label: 'About This Portfolio', action: () => alert('macOS-themed portfolio built with React!') },
        { separator: true },
        { label: 'Quit Portfolio', action: () => window.close() },
      ]
    },
    {
      name: 'File',
      items: [
        { label: 'New Window', action: () => {} },
        { label: 'Open...', action: () => {} },
        { separator: true },
        { label: 'Close Window', action: () => {} },
      ]
    },
    {
      name: 'Edit',
      items: [
        { label: 'Undo', action: () => {}, shortcut: '⌘Z' },
        { label: 'Redo', action: () => {}, shortcut: '⇧⌘Z' },
        { separator: true },
        { label: 'Cut', action: () => {}, shortcut: '⌘X' },
        { label: 'Copy', action: () => {}, shortcut: '⌘C' },
        { label: 'Paste', action: () => {}, shortcut: '⌘V' },
      ]
    },
    {
      name: 'View',
      items: [
        { label: 'Show Dock', action: () => {} },
        { label: 'Show Menu Bar', action: () => {} },
      ]
    },
    {
      name: 'Window',
      items: [
        { label: 'Minimize', action: () => {}, shortcut: '⌘M' },
        { label: 'Zoom', action: () => {} },
        { separator: true },
        { label: 'Bring All to Front', action: () => {} },
      ]
    },
    {
      name: 'Help',
      items: [
        { label: 'Portfolio Help', action: () => {} },
      ]
    },
  ]

  return (
    <div className="menu-bar">
      <div className="menu-bar-left">
        <div className="apple-logo">🍎</div>
        {menus.map((menu, index) => (
          <div
            key={index}
            className={`menu-item ${activeMenu === index ? 'active' : ''}`}
            onMouseEnter={() => setActiveMenu(index)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            {menu.name}
            {activeMenu === index && (
              <div className="menu-dropdown">
                {menu.items.map((item, itemIndex) => (
                  item.separator ? (
                    <div key={itemIndex} className="menu-separator" />
                  ) : (
                    <div
                      key={itemIndex}
                      className="menu-dropdown-item"
                      onClick={item.action}
                    >
                      <span>{item.label}</span>
                      {item.shortcut && <span className="menu-shortcut">{item.shortcut}</span>}
                    </div>
                  )
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="menu-bar-right">
        <div className="menu-time">
          {new Date().toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
          })}
        </div>
      </div>
    </div>
  )
}

export default MenuBar

