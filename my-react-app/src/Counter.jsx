import { useState } from "react";

function ClickCounter() {
  const [count, setCount] = useState(0);   // remembers the count, starts at 0

  const ClickHandle = () => {
    setCount((prevCount) => prevCount + 1); // add 1 each click
  };

  return (
    <div>
      <h1>Click Count: {count}</h1>
      <button type="button" onClick={ClickHandle}>Click Me ({count})</button>
    </div>
  );
}

export default ClickCounter;