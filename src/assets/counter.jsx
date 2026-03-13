import { useState } from "react";

function counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>React Counter App</h1>

        <h2 style={styles.count}>Count: {count}</h2>

        <div style={styles.buttons}>
          <button style={styles.incrementBtn} onClick={increment}>
            Increment
          </button>

          <button style={styles.decrementBtn} onClick={decrement}>
            Decrement
          </button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f0f4f8",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
  },

  count: {
    fontSize: "32px",
    marginBottom: "20px",
  },

  buttons: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
  },

  incrementBtn: {
    padding: "10px 20px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  decrementBtn: {
    padding: "10px 20px",
    background: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default counter;