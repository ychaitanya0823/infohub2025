import React, { useState, useEffect } from "react";

export default function QuoteGenerator() {
  const [quote, setQuote] = useState({ text: "Loading...", author: "" });

  const fetchQuote = async () => {
    try {
      const res = await fetch("https://api.quotable.io/random");
      const data = await res.json();
      setQuote({ text: data.content, author: data.author });
    } catch (err) {
      setQuote({ text: "Failed to fetch quote. Try again!", author: "" });
    }
  };

  useEffect(() => {
    fetchQuote();
    const interval = setInterval(fetchQuote, 60000); // auto-refresh every 60 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="module-box">
      <h2>✨ Motivational Quote</h2>
      <p>“{quote.text}”</p>
      {quote.author && <p>— {quote.author}</p>}
      <button onClick={fetchQuote}>New Quote</button>
    </div>
  );
}
