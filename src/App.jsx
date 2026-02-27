import { Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Products from "./pages/Products"
import Checkout from "./pages/Checkout"
import Summary from "./pages/Summary"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<Products />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/summary" element={<Summary />} />
    </Routes>
  )
}

export default App