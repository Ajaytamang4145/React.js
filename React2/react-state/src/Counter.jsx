import { useState } from "react";

export default function Counter() {
  let [count, setCount] = useState(0);
  console.log("component is rendered!");
  console.log(`count = ${count}`);
  let incCount = () => {
    setCount(count + 1);
    console.log(`inside incCount, count = ${count}`);
  };
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={incCount}>Increase Count</button>
    </div>
  );
}
