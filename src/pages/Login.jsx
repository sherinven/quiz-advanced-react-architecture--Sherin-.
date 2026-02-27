import { useNavigate } from "react-router-dom"
import "./Login.css"

function Login() {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate("/products")
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <p className="welcome-text">WELCOME BACK</p>
        <h1>Sign in to your account</h1>
        <p className="sub-text">
          Access your cart and continue shopping.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input type="email" placeholder="you@example.com" required />

          <label>Password</label>
          <input type="password" placeholder="••••••••" required />

          <button type="submit">Sign In →</button>
        </form>
      </div>
    </div>
  )
}

export default Login