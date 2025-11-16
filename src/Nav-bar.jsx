import {Link} from 'react-router-dom'
import './assets/Navbar.css'
function NavBar(){
  return <nav className="navbar">
    <div className="navbar-brand">
      <Link to='/'>Movie App</Link> 
    </div>
    <div className="navbar-links">
      <Link to='/'>Home</Link>         
      <Link to='/Favorite'>Favorite</Link>
    </div>
  </nav>
}

export default NavBar