import React, { useState, useEffect } from "react";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [result, setResult] = useState(null);

  const fetchConversion = async (amt = amount) => {
    if (!amt) return;
    try {
      const res = await fetch(
        `https://v6.exchangerate-api.com/v6/5a0dd7d7dabb61e87843068b/latest/${fromCurrency}`
      );
      const data = await res.json();
      setResult((amt * data.conversion_rates[toCurrency]).toFixed(2));
    } catch {
      setResult("Error");
    }
  };

  useEffect(() => {
    fetchConversion();
  }, [amount, fromCurrency, toCurrency]);

  return (
    <div className="module-box">
      <h2>💱 Currency Converter</h2>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        <option>INR</option>
        <option>USD</option>
        <option>EUR</option>
      </select>
      <span>➡️</span>
      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        <option>USD</option>
        <option>INR</option>
        <option>EUR</option>
      </select>
      <button onClick={() => fetchConversion()}>Convert</button>

      {result && <p>{amount} {fromCurrency} = {result} {toCurrency}</p>}
    </div>
  );
}
