import { Link } from "react-router-dom"
import "./Navbar.css"

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">OBSIDIAN</div>

      <div className="nav-links">
        <Link to="/products">Products</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/user">sherin.florentina@gmail.com</Link>
        <Link to="/">Logout</Link>
      </div>
    </div>
  )
}

export default Navbar