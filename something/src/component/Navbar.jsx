import './Navbar.css';

function Navbar() {
  return (
    <div className='navbar'>
      <div className="left">
        <img src="/apple-logo.png" alt="" />
        <a href="">Store</a>
        <a href="">Mac</a>
        <a href="">iPad</a>
        <a href="">iPhone</a>
        <a href="">AirPod</a>
        <a href="">Watch</a> 
      </div>
      <div className="middle">
        <input type="search" placeholder='Search' className='search-input'/>
        <button className='search-btn'><img className='search-icon' src='/search.png'/></button>
      </div>
      <div className="right">
        <button className='sign-in-btn'>Sign in</button>
        <button className='get-started-btn'>Get Stared</button>
      </div>
    </div>
  )
 
}



export default Navbar