import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  
  const increaseCount = () => {
    setCount(count + 1);
    console.log({ count });
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increaseCount}>+</button>
    </div>
  )
}

export default Counter;
