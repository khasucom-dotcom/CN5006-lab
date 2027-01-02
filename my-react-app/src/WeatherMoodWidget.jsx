import { useState, useEffect } from "react";

function WeatherMoodWidget({ weather }) {
  const [emoji, setEmoji] = useState("🌤️");   // the picture for this weather
  const [count, setCount] = useState(0);      // how many times clicked

  // useEffect: when the "weather" prop changes, choose the matching emoji
  useEffect(() => {
    const weatherEmojis = { Sunny: "☀️", Rainy: "🌧️", Cloudy: "☁️" };
    setEmoji(weatherEmojis[weather] || "🌤️");
  }, [weather]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div style={{ border: "2px solid #4a90e2", borderRadius: "12px",
                  padding: "12px", margin: "10px", display: "inline-block", width: "180px" }}>
      <h3>{weather}</h3>
      <div style={{ fontSize: "48px" }}>{emoji}</div>
      <button type="button" onClick={handleClick}>
        How does this make you feel? ({count})
      </button>
      <p>You clicked <b>{count}</b> times</p>
    </div>
  );
}

export default WeatherMoodWidget;