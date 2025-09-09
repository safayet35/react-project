import { useState } from "react";
const Counter = ({ color }) => {
  const [count, setCount] = useState(0);
  return (
    <div
      className={`flex-col gap-3 border-2 ${color} w-36 h-40 flex items-center justify-center`}
    >
      <h1>{count}</h1>
      <button
        onClick={() => setCount(count + 1)}
        className="border-2 border-red-500 rounded-sm px-1"
      >
        Increment
      </button>
    </div>
  );
};

export default Counter;
