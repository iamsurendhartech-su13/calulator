import React, { useState } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clearDisplay = () => {
    setInput("");
  };

  const deleteLast = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    try {
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    ".", "0", "=", "+"
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f0f4f8",
      }}
    >
      <div
        style={{
          width: "320px",
          background: "#222",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        }}
      >
        <h2
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "15px",
          }}
        >
          React Calculator
        </h2>

        <input
          type="text"
          value={input}
          readOnly
          style={{
            width: "100%",
            height: "60px",
            fontSize: "28px",
            textAlign: "right",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "none",
            padding: "10px",
            boxSizing: "border-box",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "10px",
          }}
        >
          <button
            onClick={clearDisplay}
            style={{
              gridColumn: "span 2",
              padding: "15px",
              fontSize: "20px",
              background: "#ff5252",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            C
          </button>

          <button
            onClick={deleteLast}
            style={{
              padding: "15px",
              fontSize: "20px",
              background: "#ff9800",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ⌫
          </button>

          <button
            onClick={() => handleClick("/")}
            style={{
              padding: "15px",
              fontSize: "20px",
              background: "#03a9f4",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ÷
          </button>

          {buttons.slice(0, 12).map((btn) => (
            <button
              key={btn}
              onClick={() =>
                btn === "=" ? calculate() : handleClick(btn)
              }
              style={{
                padding: "18px",
                fontSize: "20px",
                background:
                  ["+", "-", "*", "/"].includes(btn)
                    ? "#03a9f4"
                    : "#444",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              {btn === "*" ? "×" : btn}
            </button>
          ))}

          <button
            onClick={() => handleClick(".")}
            style={{
              padding: "18px",
              fontSize: "20px",
              background: "#444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            .
          </button>

          <button
            onClick={() => handleClick("0")}
            style={{
              padding: "18px",
              fontSize: "20px",
              background: "#444",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            0
          </button>

          <button
            onClick={calculate}
            style={{
              padding: "18px",
              fontSize: "20px",
              background: "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            =
          </button>

          <button
            onClick={() => handleClick("+")}
            style={{
              padding: "18px",
              fontSize: "20px",
              background: "#03a9f4",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}