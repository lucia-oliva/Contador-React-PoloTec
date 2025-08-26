import { useState } from "react";
import "./Counter.css";

const Counter = ({ title }) => {
  const [count, setCount] = useState(0);

  const handleCount = (operator) => {
    if (operator === "-" && count > 0) {
      setCount(count - 1);
    }
    if (operator === "+") {
      setCount(count + 1);
    }
  };

  return (
    <div className="container">
      <h1>{title.toUpperCase()}</h1>
      <div className="counter-buttons">
        <button onClick={() => handleCount("+")}>Sumar</button>
        <p>{count}</p>
        <button onClick={() => handleCount("-")}>Restar</button>
      </div>
    </div>
  );
};

export default Counter;
