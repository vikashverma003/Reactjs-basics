import React, { useState } from "react";

const Counters = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>here is the counter data</h1>

      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment counter</button>

      <button onClick={() => setCount(count - 1)}>Decrement counter</button>
    </div>
  );
};

export default Counters;
