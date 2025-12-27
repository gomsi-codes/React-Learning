import { useState } from 'react'
import './Sidebar.css'

function Sidebar() {
  const [extended, setExtended] = useState(false)
  return (
    <div className={`sidebar ${extended ? "expanded" : ""}`}>
    <div className="top">
        <img src="/menu.png" alt="menu" onClick={() => setExtended(!extended)} />
        {extended ? 
        <div className="menu-links">
          <a href="">About Us</a>
          <a href="/services">Services</a>
          <a href="/products">Products</a>
        </div>
        : null }
        
    </div>
    {extended ?  <div className="bottom">
        <a href="/contact">Contact Us</a>
        <a href="/help">Help</a>
        <img src="/settings.png" alt="settings" />
    </div> : null}
   
    </div>

  )
}

export default Sidebar