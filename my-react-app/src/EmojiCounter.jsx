import { useState, useEffect } from "react";

function EmojiCounter({ pic: selectedEmoji }) {
  const [image, setImage] = useState("❤️");
  const [count, setCount] = useState(0);

  // runs when the "pic" prop changes, and picks the matching emoji
  useEffect(() => {
    const emojiImages = { Love: "❤️", Like: "👍", Sad: "😢" };
    setImage(emojiImages[selectedEmoji] || "❤️");
  }, [selectedEmoji]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <p>
      {selectedEmoji}{" "}
      <button type="button" onClick={handleClick}>
        {count} <span style={{ fontSize: "28px" }}>{image}</span>
      </button>
    </p>
  );
}

export default EmojiCounter;
