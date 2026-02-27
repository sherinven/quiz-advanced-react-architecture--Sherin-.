import Navbar from "../components/Navbar"
import "./Products.css"

function Products() {
  const products = [
    { id: 1, name: "Obsidian Wireless Headphones", price: "$129.99", image: "🎧", tag: "BESTSELLER" },
    { id: 2, name: "Phantom Mechanical Keyboard", price: "$199.99", image: "⌨️", tag: "NEW" },
    { id: 3, name: "Eclipse Smart Watch", price: "$349.99", image: "⌚", tag: "PREMIUM" },
    { id: 4, name: "Nova Desk Lamp", price: "$89.99", image: "💡", tag: "POPULAR" },
    { id: 5, name: "Aura Webcam 4K", price: "$159.99", image: "📷", tag: "TOP PICK" },
    { id: 6, name: "Zen Portable Speaker", price: "$74.99", image: "📢", tag: "SALE" },
  ]

  return (
    <div>
      <Navbar />

      <div className="products-container">
        <p className="collection">OUR COLLECTION</p>
        <h1>Featured Products</h1>

        <div className="products-grid">
          {products.map((item) => (
            <div className="card" key={item.id}>
              
              <span className="badge">{item.tag}</span>

              <div className="product-emoji">
                {item.image}
              </div>

              <h3>{item.name}</h3>
              <p className="price">{item.price}</p>

              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Products