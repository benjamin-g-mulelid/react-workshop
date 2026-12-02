import { useState } from 'react';

/**
 * This counter works correctly, but the count that is logged to the console is not correct.
 * Why is that, and how can we fix it?
 * 
 * Docs: https://react.dev/reference/react/useState
 * Solution: https://react.dev/reference/react/useState#ive-updated-the-state-but-logging-gives-me-the-old-value
 */
const Counter = () => {
  const [count, setCount] = useState(0);
  
  const increaseCount = () => {
    setCount(count + 1);
    console.log({ count });
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increaseCount}>+</button>
    </div>
  );
};

export default Counter;
