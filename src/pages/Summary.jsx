import { useNavigate } from "react-router-dom"

function Summary() {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.check}>✓</div>

        <h1 style={styles.title}>Order Confirmed!</h1>
        <p style={styles.subtitle}>
          Thank you hey@gmail.com. <br />
          Your order has been placed successfully.
        </p>

        <div style={styles.infoBox}>
          <div style={styles.infoItem}>
            <span>Items</span>
            <strong>2</strong>
          </div>

          <div style={styles.infoItem}>
            <span>Total Paid</span>
            <strong style={{ color: "#ff6a00" }}>$329.98</strong>
          </div>

          <div style={styles.infoItem}>
            <span>Status</span>
            <strong style={{ color: "green" }}>Processing</strong>
          </div>
        </div>

        <button
          style={styles.button}
          onClick={() => navigate("/products")}
        >
          Continue Shopping →
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f1ec",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    textAlign: "center",
  },
  check: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "green",
    color: "white",
    fontSize: "30px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto 20px",
  },
  title: {
    marginBottom: "10px",
  },
  subtitle: {
    color: "#666",
    marginBottom: "30px",
  },
  infoBox: {
    display: "flex",
    justifyContent: "space-between",
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px",
    minWidth: "400px",
  },
  infoItem: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  button: {
    padding: "12px 20px",
    background: "#111",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
}

export default Summary