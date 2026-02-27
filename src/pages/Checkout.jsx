import { useNavigate } from "react-router-dom"

function Checkout() {
  const navigate = useNavigate()

  const cartItems = [
    {
      id: 1,
      name: "Phantom Mechanical Keyboard",
      price: 199.99,
    },
    {
      id: 2,
      name: "Obsidian Wireless Headphones",
      price: 129.99,
    },
  ]

  const total = cartItems.reduce((acc, item) => acc + item.price, 0)

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Cart</h1>

      <div style={styles.content}>
        {/* LEFT SIDE */}
        <div style={styles.items}>
          {cartItems.map((item) => (
            <div key={item.id} style={styles.itemCard}>
              <div>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p style={{ margin: 0, color: "#777" }}>Qty: 1</p>
              </div>
              <h3 style={{ color: "#ff6a00" }}>
                ${item.price.toFixed(2)}
              </h3>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.summary}>
          <h3>Order Summary</h3>

          {cartItems.map((item) => (
            <div key={item.id} style={styles.summaryRow}>
              <span>{item.name}</span>
              <span>${item.price.toFixed(2)}</span>
            </div>
          ))}

          <hr />

          <div style={styles.totalRow}>
            <strong>Total</strong>
            <strong style={{ color: "#ff6a00" }}>
              ${total.toFixed(2)}
            </strong>
          </div>

          <button
  style={styles.button}
  onClick={() => navigate("/summary")}
>
  Place Order →
</button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: "40px",
    background: "#f4f1ec",
    minHeight: "100vh",
  },
  title: {
    marginBottom: "30px",
  },
  content: {
    display: "flex",
    gap: "40px",
  },
  items: {
    flex: 2,
  },
  itemCard: {
    background: "white",
    padding: "20px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: "8px",
  },
  summary: {
    flex: 1,
    background: "#111",
    color: "white",
    padding: "20px",
    borderRadius: "8px",
    height: "fit-content",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
    fontSize: "14px",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    fontSize: "18px",
  },
  button: {
    marginTop: "20px",
    width: "100%",
    padding: "12px",
    background: "#ff6a00",
    border: "none",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
}

export default Checkout