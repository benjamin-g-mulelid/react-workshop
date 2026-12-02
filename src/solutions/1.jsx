import { useState } from 'react';

const Counter = () => {
  /**
   * Use state to track the count
   */
  const [count, setCount] = useState(0);
  
  const increaseCount = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increaseCount}>+</button>
    </div>
  );
};

export default Counter;
