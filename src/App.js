import React, { useState } from "react";
import "./App.css";

function App() {
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState("");
  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [others, setOthers] = useState("");
  const [balance, setBalance] = useState(null);
  const [message, setMessage] = useState("");

  const handleCalculate = () => {
    // Validate inputs
    if (
      income === "" ||
      rent === "" ||
      food === "" ||
      transport === "" ||
      others === ""
    ) {
      alert("Please fill all fields!");
      return;
    }

    if (
      income < 0 ||
      rent < 0 ||
      food < 0 ||
      transport < 0 ||
      others < 0
    ) {
      alert("Please enter only positive values!");
      return;
    }

    // Calculate balance
    const result = income - (rent + food + transport + others);
    setBalance(result);

    // Display message
    if (result < 0) {
      setMessage("You are overspending!");
    } else {
      setMessage("Good job managing your expenses!");
    }
  };

  return (
    <div className="container">
      <h2>💰 Budget Calculator</h2>

      <div className="form-group">
        <label>Monthly Income:</label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
        />

        <label>Rent / EMI:</label>
        <input
          type="number"
          value={rent}
          onChange={(e) => setRent(Number(e.target.value))}
        />

        <label>Food Expenses:</label>
        <input
          type="number"
          value={food}
          onChange={(e) => setFood(Number(e.target.value))}
        />

        <label>Transport Expenses:</label>
        <input
          type="number"
          value={transport}
          onChange={(e) => setTransport(Number(e.target.value))}
        />

        <label>Other Expenses:</label>
        <input
          type="number"
          value={others}
          onChange={(e) => setOthers(Number(e.target.value))}
        />

        <button onClick={handleCalculate}>Calculate Balance</button>
      </div>

      {balance !== null && (
  <div className={`result ${balance < 0 ? "negative" : "positive"}`}>
    <h3>Remaining Balance: ₹{balance}</h3>
    <p>{message}</p>
  </div>
)}
    </div>
  );
}

export default App;